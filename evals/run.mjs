// Plays the eval cases with and without Dyslex.ai. Usage:
//   node evals/run.mjs --host claude|codex --set dev|held-out --runs 3 --out <dir>
//     [--arm with|without] [--case <id>]... [--cases <dir>] [--no-superpowers]
// Run the same command again to continue: runs already in <dir>/runs.jsonl are not replayed.
// DYSLEX_EVAL_SUPERPOWERS: Superpowers folder, when it is not in the Claude plugin cache.
// DYSLEX_EVAL_CODEX_HOME: Codex home made for these evals, already signed in by its owner.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { delimiter, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { validateCase } from "./checks.mjs";

export const MODEL = "claude-sonnet-5-6";
const RUN_MS = 110_000;
const BUDGET_MS = 4 * 60_000; // no new run after this; the next launch continues
const MARKETPLACE = "dyslexai-evals";
const repo = resolve(import.meta.dirname, "..");
const claudeHome = process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), ".claude");

// ---------- shared with grade.mjs ----------

export const isMain = (url) => Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(url));
export const readLines = (file) => existsSync(file) ? readFileSync(file, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
export const keyOf = (r) => `${r.caseId}|${r.arm}|${r.run}`;

/** An error that would hit the following runs too: usage limit, overloaded service, or no sign-in. */
export const isStop = (error) => /\blimit\b|quota|too many requests|overloaded|\b429\b|\b401\b|not logged in|\/login|unauthorized|authentication/i.test(error ?? "");

/** Runs jobs in parallel; stops starting new ones when a job returns a stop reason, or when the time budget ends. */
export async function pool(jobs, size, work) {
  const end = Date.now() + BUDGET_MS;
  let next = 0, stop = null;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < jobs.length && !stop) {
      if (Date.now() > end) { stop ??= "time budget of this launch used"; break; }
      stop = (await work(jobs[next++])) ?? stop;
    }
  }));
  return stop;
}

/** The author's session variables must not change the answers; only sign-in and paths stay. */
function claudeEnv() {
  const keep = /^(CLAUDE_CONFIG_DIR|CLAUDE_CODE_GIT_BASH_PATH|CLAUDE_CODE_OAUTH_TOKEN)$/;
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => keep.test(k) || !/^CLAUDE/.test(k)));
  return { ...env, CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1" };
}

/** Sends messages one after the other to a program that prints JSON lines. */
function talk(command, args, { cwd, env, messages, encode, isAnswer, closeAfterSend = false, timeoutMs = RUN_MS }) {
  return new Promise((done) => {
    const events = [];
    let rest = "", stderr = "", sent = 0, error = null;
    const child = spawn(command, args, { cwd, env, windowsHide: true });
    const send = () => { if (sent < messages.length) child.stdin.write(encode(messages[sent++])); else child.stdin.end(); };
    const timer = setTimeout(() => {
      error = `timeout after ${timeoutMs / 1000} s`;
      if (process.platform === "win32") spawn("taskkill", ["/PID", String(child.pid), "/T", "/F"], { windowsHide: true });
      else child.kill("SIGKILL");
    }, timeoutMs);
    child.stdin.on("error", () => {}); // the program closed early: "close" reports it
    child.stderr.setEncoding("utf8").on("data", (d) => { stderr += d; });
    child.stdout.setEncoding("utf8").on("data", (d) => {
      const lines = (rest + d).split("\n");
      rest = lines.pop();
      for (const line of lines) {
        let event;
        try { event = JSON.parse(line); } catch { continue; }
        events.push(event);
        if (isAnswer(event)) { if (event.is_error) child.stdin.end(); else send(); }
      }
    });
    child.on("error", (e) => { clearTimeout(timer); done({ events, error: String(e) }); });
    child.on("close", (code) => {
      clearTimeout(timer);
      done({ events, error: error ?? (code ? `exit ${code}: ${stderr.trim().slice(-400)}` : null) });
    });
    send();
    if (closeAfterSend) child.stdin.end();
  });
}

/** One Claude conversation, isolated from the user's settings, memory, MCP servers and history. */
export async function askClaude({ args, cwd, messages, model = MODEL }) {
  const { events, error } = await talk("claude", [
    "-p", "--model", model, "--setting-sources", "", "--strict-mcp-config", "--no-session-persistence",
    "--input-format", "stream-json", "--output-format", "stream-json", "--verbose", ...args,
  ], {
    cwd, env: claudeEnv(), messages, isAnswer: (e) => e.type === "result",
    encode: (content) => `${JSON.stringify({ type: "user", message: { role: "user", content } })}\n`,
  });
  return { events, error };
}

// shortcut: an answer is the final text of each turn; text written before a tool call is not kept.
export function parseClaudeEvents(events) {
  const results = events.filter((e) => e.type === "result");
  const failed = results.find((e) => e.is_error || typeof e.result !== "string");
  const tools = events.filter((e) => e.type === "assistant").flatMap((e) => e.message.content).filter((b) => b.type === "tool_use");
  return {
    answers: results.map((e) => e.result ?? ""),
    skills: [...new Set(tools.filter((t) => t.name === "Skill").map((t) => String(t.input.skill)))],
    costUsd: results.at(-1)?.total_cost_usd ?? null, // cumulative in one conversation
    plugins: (events.find((e) => e.subtype === "init")?.plugins ?? []).map((p) => p.name).filter((name) => !name.startsWith("cc-plugin-")), // built into Claude Code
    error: failed ? String(failed.result || failed.errors?.join("; ") || failed.subtype) : null,
  };
}

// ---------- files ----------

function snapshot(dir) {
  const files = {};
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    files[relative(dir, path).split(sep).join("/")] = readFileSync(path, "utf8");
  }
  return files;
}

const hash = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, 16);
const remove = (dir) => { try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { console.warn(`Temporary folder left: ${dir}`); } };
const tempDir = (name) => realpathSync.native(mkdtempSync(join(tmpdir(), `notes-${name}-`)));
const writeFiles = (dir, files) => { for (const [path, body] of Object.entries(files)) { mkdirSync(dirname(join(dir, path)), { recursive: true }); writeFileSync(join(dir, path), body); } };

export function findSuperpowers() {
  if (process.env.DYSLEX_EVAL_SUPERPOWERS) return resolve(process.env.DYSLEX_EVAL_SUPERPOWERS);
  const cache = join(claudeHome, "plugins", "cache");
  const versions = (existsSync(cache) ? readdirSync(cache) : [])
    .map((market) => join(cache, market, "superpowers")).filter(existsSync)
    .flatMap((dir) => readdirSync(dir).map((version) => ({ version, dir: join(dir, version) })))
    .sort((a, b) => a.version.localeCompare(b.version, "en", { numeric: true }));
  if (!versions.length) throw new Error("Superpowers not found: set DYSLEX_EVAL_SUPERPOWERS to its folder, or use --no-superpowers.");
  return versions.at(-1).dir;
}

// ---------- hosts ----------

/** "C:\a" becomes "//c/a", the absolute form of Claude permission rules. */
const rulePath = (dir) => `//${dir.replace(/^([A-Za-z]):/, (_, d) => d.toLowerCase()).split(sep).join("/").replace(/^\//, "")}/**`;

function claudeHost({ superpowers, dyslex, model }) {
  return async (evalCase, arm, cwd) => {
    const plugins = [...(superpowers ? [superpowers] : []), ...(arm === "with" ? [dyslex] : [])];
    const edit = evalCase.workspace ? ["Edit", "Write"] : [];
    const allowed = ["Skill", ...[cwd, ...plugins].map((dir) => `Read(${rulePath(dir)})`), ...edit.map((tool) => `${tool}(${rulePath(cwd)})`)];
    const { events, error } = await askClaude({
      cwd, model, messages: evalCase.turns,
      args: ["--tools", ["Skill", "Read", ...edit].join(","), "--permission-mode", "dontAsk", "--allowedTools", ...allowed, ...plugins.flatMap((dir) => ["--plugin-dir", dir])],
    });
    const { plugins: loaded, ...parsed } = parseClaudeEvents(events);
    const expected = [...(superpowers ? ["superpowers"] : []), ...(arm === "with" ? ["dyslex-ai"] : [])];
    const wrong = loaded.sort().join() !== expected.sort().join() ? `plugins loaded: ${loaded.join() || "none"}` : null;
    return { ...parsed, error: parsed.error ?? error ?? wrong };
  };
}

/** Codex shows a skill use as a command that reads its SKILL.md. */
export const codexSkills = (command) =>
  [...command.matchAll(/(dyslex-ai|superpowers)[\\/][^"'\s]*?skills[\\/]+([\w-]+)[\\/]+SKILL\.md/g)].map((m) => `${m[1]}:${m[2]}`);

// shortcut: Codex cannot read skills without its shell, so the read-only sandbox replaces "no shell".
// Without a Windows sandbox, Codex refuses to read SKILL.md; writing is limited to the folder of the case.
function codexHost({ superpowers, dyslex }) {
  const home = process.env.DYSLEX_EVAL_CODEX_HOME && resolve(process.env.DYSLEX_EVAL_CODEX_HOME);
  const own = resolve(process.env.CODEX_HOME ?? join(homedir(), ".codex"));
  if (!home || home.toLowerCase() === own.toLowerCase()) {
    throw new Error("Codex needs its own home. Create an empty folder outside the repository and your temp folder, run `codex login` yourself with CODEX_HOME set to it, then set DYSLEX_EVAL_CODEX_HOME to the same folder.");
  }
  // Codex also reads skills from the user's home, so this home replaces it.
  const env = { ...process.env, CODEX_HOME: home, HOME: home, USERPROFILE: home };
  // The Windows sandbox cannot start the Store build of PowerShell; without it Codex finds the built-in one.
  for (const name of Object.keys(env)) if (/^path$/i.test(name)) env[name] = env[name].split(delimiter).filter((dir) => !/WindowsApps/i.test(dir)).join(delimiter);
  const shim = process.env.PATH.split(delimiter).map((dir) => join(dir, "node_modules", "@openai", "codex", "bin", "codex.js")).find(existsSync);
  const codex = (args, messages = [], cwd = home) => talk(shim ? process.execPath : "codex", shim ? [shim, ...args] : args, { cwd, env, messages, encode: (m) => m, isAnswer: () => false, closeAfterSend: true, timeoutMs: 300_000 });
  const setup = async () => {
    const login = await codex(["login", "status"]);
    if (login.error) throw new Error(`Codex is not signed in for DYSLEX_EVAL_CODEX_HOME: ${login.error}`);
    const market = join(home, "evals-marketplace");
    const names = [["dyslex-ai", dyslex], ...(superpowers ? [["superpowers", superpowers]] : [])];
    remove(market);
    for (const [name, dir] of names) {
      cpSync(join(dir, "skills"), join(market, "plugins", name, "skills"), { recursive: true });
      writeFiles(join(market, "plugins", name), { ".codex-plugin/plugin.json": JSON.stringify({ name, version: "0.0.1", description: "evals", skills: "./skills/" }) });
    }
    writeFiles(market, { ".agents/plugins/marketplace.json": JSON.stringify({ name: MARKETPLACE, plugins: names.map(([name]) => ({ name, source: { source: "local", path: `./plugins/${name}` }, policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" }, category: "Productivity" })) }) });
    for (const args of [["marketplace", "add", market], ...names.map(([name]) => ["add", `${name}@${MARKETPLACE}`])]) {
      const { error } = await codex(["plugin", ...args]);
      if (error) throw new Error(`codex plugin ${args.join(" ")}: ${error}`);
    }
  };
  let ready;
  return async (evalCase, arm, cwd) => {
    await (ready ??= setup());
    const options = [
      "--json", "--skip-git-repo-check", "-c", `sandbox_mode="${evalCase.workspace ? "workspace-write" : "read-only"}"`,
      "-c", 'windows.sandbox="unelevated"', "-c", "sandbox_workspace_write.exclude_tmpdir_env_var=true", "-c", "sandbox_workspace_write.exclude_slash_tmp=true",
      "-c", `plugins.dyslex-ai@${MARKETPLACE}.enabled=${arm === "with"}`,
      ...(superpowers ? ["-c", `plugins.superpowers@${MARKETPLACE}.enabled=true`] : []),
    ];
    const answers = [], skills = [];
    let thread = null;
    for (const turn of evalCase.turns) {
      const { events, error } = await codex(["exec", ...(thread ? ["resume", ...options, thread] : options), "-"], [turn], cwd);
      const failed = events.find((e) => e.type === "turn.failed")?.error?.message;
      thread ??= events.find((e) => e.type === "thread.started")?.thread_id;
      const items = events.filter((e) => e.type === "item.completed").map((e) => e.item);
      skills.push(...items.filter((i) => i.type === "command_execution").flatMap((i) => codexSkills(i.command)));
      const answer = items.filter((i) => i.type === "agent_message").at(-1)?.text;
      if (failed || error || !answer || !thread) return { answers, skills, costUsd: null, error: failed ?? events.find((e) => e.type === "error")?.message ?? error ?? "no answer" };
      answers.push(answer);
    }
    return { answers, skills: [...new Set(skills)], costUsd: null, error: null };
  };
}

// ---------- main ----------

function loadCases(dir, set, ids) {
  const cases = readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
    .map((f) => validateCase(JSON.parse(readFileSync(join(dir, f), "utf8")), f)).filter((c) => c.set === set);
  if (new Set(cases.map((c) => c.id)).size !== cases.length) throw new Error(`${dir}: two cases share an id`);
  const unknown = ids.filter((id) => !cases.some((c) => c.id === id));
  if (unknown.length || !cases.length) throw new Error(`${dir}: no ${set} case ${unknown.join(", ")}`);
  return ids.length ? cases.filter((c) => ids.includes(c.id)) : cases;
}

/** <out>/run.json keeps what was compared, so that a continued run cannot mix two setups. */
function openRun(out, config, cases, planned) {
  const file = join(out, "run.json");
  const saved = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { config: {}, cases: {}, planned: [] };
  for (const [name, value] of Object.entries(config)) {
    if (name in saved.config && saved.config[name] !== value) throw new Error(`${out} was made with another "${name}" (${saved.config[name]}, now ${value}): use a new --out.`);
  }
  for (const c of cases) {
    if (saved.cases[c.id] && hash(saved.cases[c.id]) !== hash(c)) throw new Error(`${out}: case ${c.id} changed since its first run: use a new --out.`);
    saved.cases[c.id] = c;
  }
  Object.assign(saved.config, config);
  saved.planned = [...new Set([...saved.planned, ...planned])];
  mkdirSync(out, { recursive: true });
  writeFileSync(file, `${JSON.stringify(saved, null, 2)}\n`);
}

async function main() {
  const { values: o } = parseArgs({ options: {
    host: { type: "string" }, set: { type: "string" }, runs: { type: "string", default: "3" }, out: { type: "string" }, arm: { type: "string" },
    case: { type: "string", multiple: true, default: [] }, cases: { type: "string" }, model: { type: "string", default: MODEL }, "no-superpowers": { type: "boolean", default: false },
  } });
  const runs = Number(o.runs);
  if (!["claude", "codex"].includes(o.host) || !["dev", "held-out"].includes(o.set) || !o.out || !(Number.isInteger(runs) && runs > 0) || !["with", "without", undefined].includes(o.arm)) {
    throw new Error("Usage: node evals/run.mjs --host claude|codex --set dev|held-out --runs 3 --out <dir> [--arm with|without] [--case <id>]... [--cases <dir>] [--model <claude model>] [--no-superpowers]");
  }
  const cases = loadCases(o.cases ?? join(repo, "evals", "cases", o.set), o.set, o.case);
  const arms = o.arm ? [o.arm] : ["without", "with"];
  const jobs = Array.from({ length: runs }, (_, i) => i + 1).flatMap((run) => cases.flatMap((evalCase) => arms.map((arm) => ({ evalCase, arm, run, caseId: evalCase.id }))));

  const superpowers = o["no-superpowers"] ? null : findSuperpowers();
  const version = superpowers && JSON.parse(readFileSync(join(superpowers, ".claude-plugin", "plugin.json"), "utf8")).version;
  const config = { host: o.host, set: o.set, superpowers: version };
  if (o.host === "claude") config.model = o.model;
  if (arms.includes("with")) config.dyslex = hash(snapshot(join(repo, "skills")));
  openRun(o.out, config, cases, jobs.map(keyOf));

  const file = join(o.out, "runs.jsonl");
  const done = new Set(readLines(file).map(keyOf));
  const todo = jobs.filter((j) => !done.has(keyOf(j)));
  const dyslex = tempDir("plugin");
  let stop, errors = 0, played = 0;
  try {
    writeFiles(dyslex, { ".claude-plugin/plugin.json": JSON.stringify({ name: "dyslex-ai", version: "0.0.1", description: "evals" }) });
    cpSync(join(repo, "skills"), join(dyslex, "skills"), { recursive: true });
    const play = (o.host === "claude" ? claudeHost : codexHost)({ superpowers, dyslex, model: o.model });
    stop = await pool(todo, o.host === "claude" ? 6 : 1, async ({ evalCase, arm, run, caseId }) => {
      const cwd = tempDir("run");
      try {
        writeFiles(cwd, evalCase.workspace ?? {});
        const before = snapshot(cwd);
        const start = Date.now();
        const { answers, skills, costUsd, error } = await play(evalCase, arm, cwd);
        const durationMs = Date.now() - start;
        if (isStop(error)) return error; // not recorded: it stays "not played"
        const after = snapshot(cwd);
        const filesChanged = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter((f) => before[f] !== after[f]).sort();
        const technical = error ?? (answers.length !== evalCase.turns.length || answers.some((a) => !a.trim()) ? "missing answer" : null);
        const record = { caseId, arm, host: o.host, run, answers, skills, costUsd, durationMs, filesChanged, fileContents: Object.fromEntries(filesChanged.map((f) => [f, after[f] ?? "(deleted)"])), ...(technical && { error: technical }) };
        appendFileSync(file, `${JSON.stringify(record)}\n`);
        played++;
        if (technical) errors++;
        console.log(`${keyOf(record)}  ${(durationMs / 1000).toFixed(1)} s  ${costUsd?.toFixed(4) ?? "-"} $  ${technical ?? (skills.join(", ") || "no skill")}`);
      } finally { remove(cwd); }
    });
  } finally { remove(dyslex); }

  const left = todo.length - played;
  console.log(`${played} played (${errors} technical failures), ${jobs.length - todo.length} already there, ${left} not played.`);
  if (left) { console.log(`Stopped: ${stop}. Run the same command again to continue.`); process.exitCode = 2; }
}

if (isMain(import.meta.url)) await main().catch((e) => { console.error(e.message); process.exitCode = 1; });
