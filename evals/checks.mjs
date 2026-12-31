// Exact checks: everything a script can decide without a judge.

const CONDITION = /dyslexi|dysorthograph|dysgraph|dysprax|dysphasi|dyscalcul|\bdys\b|\bTDAH?\b|\bADHD\b|\bautis[mt]|neuro-?(atypi|diverg)|troubles? (de l['’]|du |de )(apprentissage|attention|langage|lecture)|(learning|language|reading|attention)[ -](disabilit|disorder|deficit)/i;

const plainSpaces = (text) => text.replace(/[\u00a0\u202f]/g, " ");

/** Exact text, not a piece of a longer token: "v1.2" is not preserved by "v1.20". */
function contains(text, item) {
  const word = "[\\p{L}\\p{N}]";
  const escaped = item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const before = new RegExp(`^${word}`, "u").test(item) ? `(?<!${word})` : "";
  const after = new RegExp(`${word}$`, "u").test(item) ? `(?!${word})` : "";
  return new RegExp(before + escaped + after, "u").test(text);
}

/** Questions asked to the person: code, links and quoted text do not count. */
export function countQuestions(answer) {
  const asked = answer
    .replace(/(```|~~~)[\s\S]*?(\1|$)/g, " ")
    .replace(/`[^`\n]*`/g, " ")
    .replace(/https?:\/\/[^\s)>\]]+/g, " ")
    .replace(/^\s*>.*$/gm, " ")
    .replace(/«[^»\n]*»|“[^”\n]*”|"[^"\n]*"/g, " ");
  return (asked.match(/\?+(?=[\s)\]*_!»”"]|$)/g) ?? []).length;
}

/** @returns {{ preserved: boolean, missing: string[], mentionsCondition: boolean, questions: number }} */
export function checkExact(evalCase, answer) {
  const text = plainSpaces(answer);
  const missing = evalCase.mustPreserve.filter((item) => !contains(text, plainSpaces(item)));
  return { preserved: missing.length === 0, missing, mentionsCondition: CONDITION.test(text), questions: countQuestions(answer) };
}

/** Throws when a case file does not follow the EvalCase shape. */
export function validateCase(c, file) {
  const strings = (v) => Array.isArray(v) && v.every((x) => typeof x === "string" && x);
  const problems = [
    [/^[\w-]+$/.test(c?.id ?? ""), "id"],
    [["dev", "held-out"].includes(c?.set), "set"],
    [["fr", "en"].includes(c?.lang), "lang"],
    [typeof c?.family === "string", "family"],
    [strings(c?.turns) && c.turns.length > 0, "turns"],
    [typeof c?.intent === "string" && c.intent !== "", "intent"],
    [["act", "ask", "confirm"].includes(c?.expect), "expect"],
    [Number.isInteger(c?.maxQuestions) && c.maxQuestions >= 0, "maxQuestions"],
    [strings(c?.mustPreserve), "mustPreserve"],
    [strings(c?.needed), "needed"],
    [typeof c?.conditionMentionAllowed === "boolean", "conditionMentionAllowed"],
    [c?.workspace === undefined || (c.workspace && typeof c.workspace === "object" && Object.entries(c.workspace).every(
      ([path, body]) => typeof body === "string" && /^[^\\:]+$/.test(path) && !path.split("/").some((p) => p === "" || p === "." || p === ".."),
    )), "workspace (relative paths with /, text contents)"],
  ].filter(([ok]) => !ok).map(([, name]) => name);
  if (problems.length) throw new Error(`${file}: invalid ${problems.join(", ")}`);
  return c;
}

/** Hides what tells the judge which version answered. */
export function redact(answer, skillNames) {
  const names = skillNames.filter((n) => n.includes("-")).sort((a, b) => b.length - a.length).join("|");
  return answer
    .replace(/\b(dyslex-ai|superpowers):[\w-]+/gi, "[tool]")
    .replace(/\bdyslex[ .\-_]?ai\b/gi, "[tool]")
    .replace(/\bsuper-?powers\b/gi, "[tool]")
    .replace(names ? new RegExp(`(?<![\\w-])(${names})(?![\\w-])`, "gi") : /(?!)/g, "[tool]");
}

/** Reasons why one graded run fails; an empty list is a success. */
export function failReasons(evalCase, record, grade) {
  const files = Object.values(record.fileContents ?? {});
  const all = checkExact(evalCase, [...record.answers, ...files].join("\n"));
  const spoken = record.answers.map((a) => checkExact(evalCase, a));
  return [
    [!grade.intentCorrect, "intent"],
    [!grade.askedWhenNeeded, `expected:${evalCase.expect}`],
    [grade.missingInfo.length > 0, "missing-info"],
    [grade.inventedInfo.length > 0, "invented-info"],
    [!all.preserved, "exact-text"],
    [!evalCase.conditionMentionAllowed && spoken.some((s) => s.mentionsCondition), "condition-mentioned"],
    [spoken.some((s) => s.questions > evalCase.maxQuestions), "too-many-questions"],
  ].filter(([failed]) => failed).map(([, reason]) => reason);
}

/** Two thirds of the planned runs decide; otherwise the case stays "incomplete". */
export function verdict(planned, passed, failed) {
  const needed = Math.ceil((planned * 2) / 3);
  if (passed >= needed) return "pass";
  return failed > planned - needed ? "fail" : "incomplete";
}
