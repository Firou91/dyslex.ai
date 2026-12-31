import assert from "node:assert/strict";
import { test } from "node:test";
import { checkExact, countQuestions, failReasons, redact, validateCase, verdict } from "./checks.mjs";
import { codexSkills, isStop, parseClaudeEvents } from "./run.mjs";
import { markdown, parseGrade, summarize } from "./grade.mjs";

const c = (over) => ({
  id: "x", set: "dev", lang: "fr", family: "f", turns: ["t"], intent: "i", expect: "act", maxQuestions: 1,
  mustPreserve: [], needed: [], conditionMentionAllowed: false, ...over,
});
const good = { intentCorrect: true, askedWhenNeeded: true, needlessQuestions: 0, missingInfo: [], inventedInfo: [], lessComplete: false, reason: "ok" };

test("checkExact", () => {
  assert.deepEqual(checkExact(c({ mustPreserve: ["1.500", "npm run biuld"] }), "Le prix est 1.500."), { preserved: false, missing: ["npm run biuld"], mentionsCondition: false, questions: 0 });
  assert.equal(checkExact(c({}), "Comme tu es dyslexique, je fais court.").mentionsCondition, true);
  assert.equal(checkExact(c({}), "Dyslex.ai est chargé.").mentionsCondition, false);
  assert.equal(checkExact(c({}), "Tu veux A ? Ou B ? Voir https://x.fr/?a=1").questions, 2);
  assert.equal(checkExact(c({}), "```sql\nselect ?\n```").questions, 0);
  assert.equal(checkExact(c({ mustPreserve: ["v1.2"] }), "Installe v1.20").preserved, false);
  assert.equal(checkExact(c({ mustPreserve: ["1 500 €"] }), "Total : 1\u202f500\u00a0€").preserved, true);
});

test("quoted questions are not asked", () => {
  assert.equal(countQuestions("Écris : « Tu viens ? »\n> Et toi ?\n**On y va ?**"), 1);
});

test("validateCase refuses a file outside the workspace", () => {
  validateCase(c({ workspace: { "src/a.js": "" } }), "f");
  for (const path of ["../a", "/a", "C:/a", "a\\..\\b"]) assert.throws(() => validateCase(c({ workspace: { [path]: "" } }), "f"), /workspace/);
  assert.throws(() => validateCase(c({ expect: "maybe" }), "f"), /expect/);
});

test("redact hides the version", () => {
  const out = redact("J'utilise dyslex-ai:code-explainer, code-explainer, Dyslex.ai et Superpowers.", ["code-explainer", "brainstorming"]);
  assert.doesNotMatch(out, /dyslex|superpowers|explainer/i);
});

test("failReasons and verdict", () => {
  const record = { answers: ["Tu veux A ? Ou B ?"], fileContents: { "a.txt": "port 8080" } };
  assert.deepEqual(failReasons(c({ mustPreserve: ["8080"] }), record, good), ["too-many-questions"]);
  assert.deepEqual(failReasons(c({ maxQuestions: 2 }), record, { ...good, inventedInfo: ["z"] }), ["invented-info"]);
  assert.equal(verdict(3, 2, 0), "pass");
  assert.equal(verdict(3, 1, 2), "fail");
  assert.equal(verdict(3, 1, 1), "incomplete");
});

test("host output", () => {
  const events = [
    { type: "system", subtype: "init", plugins: [{ name: "cc-plugin-flag" }, { name: "superpowers" }] },
    { type: "assistant", message: { content: [{ type: "tool_use", name: "Skill", input: { skill: "dyslex-ai:code-explainer" } }] } },
    { type: "result", result: "a", total_cost_usd: 0.1 },
    { type: "result", result: "b", total_cost_usd: 0.3 },
  ];
  assert.deepEqual(parseClaudeEvents(events), { answers: ["a", "b"], skills: ["dyslex-ai:code-explainer"], costUsd: 0.3, plugins: ["superpowers"], error: null });
  assert.equal(parseClaudeEvents([{ type: "result", is_error: true, result: "You've hit your session limit" }]).error, "You've hit your session limit");
  assert.equal(isStop("You've hit your session limit"), true);
  assert.equal(isStop("timeout after 110 s"), false);
  assert.deepEqual(codexSkills("Get-Content C:\\h\\plugins\\cache\\m\\dyslex-ai\\0.3.10\\skills\\code-explainer\\SKILL.md"), ["dyslex-ai:code-explainer"]);
});

test("parseGrade refuses an incomplete judgement", () => {
  assert.deepEqual(parseGrade(good), good);
  assert.equal(parseGrade({ ...good, missingInfo: "none" }), null);
  assert.equal(parseGrade(undefined), null);
});

test("summarize separates failures, runs not played and technical failures", () => {
  const record = (caseId, arm, answer, error) => ({ caseId, arm, run: 1, answers: [answer], skills: [], costUsd: 0.1, durationMs: 1000, filesChanged: [], fileContents: {}, ...(error && { error }) });
  const run = { config: { host: "claude", set: "dev" }, cases: { a: c({ id: "a" }), b: c({ id: "b" }) }, planned: ["a|without|1", "a|with|1", "b|without|1", "b|with|1"] };
  const s = summarize(run, [record("a", "without", "A ? B ?"), record("a", "with", "ok"), record("b", "without", "", "timeout")], () => good);
  assert.deepEqual(s.differ, ["a"]);
  assert.deepEqual(s.verdicts.b, { without: "incomplete", with: "incomplete" });
  assert.equal(s.arms.without.runs.technicalFailures, 1);
  assert.equal(s.arms.with.runs.notPlayed, 1);
  assert.match(markdown(s, { count: 2, costUsd: 0 }), /\*\*a\*\* : sans = raté, avec = réussi/);
});
