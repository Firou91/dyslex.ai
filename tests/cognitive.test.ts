import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  ADAPTATION_RULES,
  DEFAULT_FUNCTIONAL_STATE,
  EVIDENCE_SOURCES,
  getEvidenceSource,
  getRulesForDimension,
  setFunctionalLoad
} from "../src/cognitive/index.js";

interface InteractionScenario {
  id: string;
  domain: string;
  risk: string;
  input: string;
  expectedStrategies: string[];
  mustPreserve: string[];
}

async function readScenarios(): Promise<InteractionScenario[]> {
  const raw = await readFile("tests/fixtures/interaction-scenarios.json", "utf8");
  return JSON.parse(raw) as InteractionScenario[];
}

test("evidence registry exposes source links for each source", () => {
  assert.ok(EVIDENCE_SOURCES.length >= 25);
  for (const source of EVIDENCE_SOURCES) {
    assert.match(source.id, /^EVD-\d{3}$/);
    assert.ok(source.title.length > 0);
    assert.ok(source.authors.length > 0);
    assert.ok(source.year >= 1900);
    assert.ok(source.links.length > 0);
  }
});

test("evidence lookup returns a stable source by id", () => {
  const source = getEvidenceSource("EVD-022");
  assert.equal(source?.doi, "10.1007/s10648-019-09465-5");
  assert.equal(source?.confidence, "high");
});

test("functional state defaults every dimension to unknown", () => {
  assert.equal(DEFAULT_FUNCTIONAL_STATE.workingMemory.multiStepInstructionLoad, "unknown");
  assert.equal(DEFAULT_FUNCTIONAL_STATE.numericalProcessing.dateTimeAmbiguityLoad, "unknown");
  assert.equal(DEFAULT_FUNCTIONAL_STATE.interaction.overAdaptationRisk, "unknown");
});

test("functional state can be updated without mutating defaults", () => {
  const updated = setFunctionalLoad(DEFAULT_FUNCTIONAL_STATE, "workingMemory.multiStepInstructionLoad", "high");

  assert.equal(updated.workingMemory.multiStepInstructionLoad, "high");
  assert.equal(DEFAULT_FUNCTIONAL_STATE.workingMemory.multiStepInstructionLoad, "unknown");
});

test("adaptation rules trace every behavior to evidence and avoid diagnosis labels", () => {
  const evidenceIds = new Set(EVIDENCE_SOURCES.map((source) => source.id));

  assert.ok(ADAPTATION_RULES.length >= 8);
  for (const rule of ADAPTATION_RULES) {
    assert.ok(rule.problem.length > 0);
    assert.ok(rule.functionalDimensions.length > 0);
    assert.ok(rule.evidenceIds.length > 0);
    assert.ok(rule.evidenceIds.every((id) => evidenceIds.has(id)));
    assert.doesNotMatch(rule.problem, /\bdyslexic mode\b|\bdyspraxic mode\b|\bdyscalculic mode\b/i);
  }
});

test("working memory rules externalize state instead of repeating everything", () => {
  const rules = getRulesForDimension("workingMemory.multiStepInstructionLoad");
  assert.ok(rules.some((rule) => rule.agentStrategy.includes("externalize-current-state")));
  assert.ok(rules.some((rule) => rule.avoid.includes("repeat-entire-procedure-unnecessarily")));
});

test("interaction scenarios cover the minimum cognitive-risk groups", async () => {
  const scenarios = await readScenarios();
  const risks = new Set(scenarios.map((scenario) => scenario.risk));
  const domains = new Set(scenarios.map((scenario) => scenario.domain));
  const strategies = new Set<string>(ADAPTATION_RULES.flatMap((rule) => rule.agentStrategy));

  assert.ok(risks.has("spelling-variability"));
  assert.ok(risks.has("missing-words"));
  assert.ok(risks.has("disordered-goals"));
  assert.ok(risks.has("dense-instructions"));
  assert.ok(risks.has("numeric-ambiguity"));
  assert.ok(risks.has("tool-sequence-load"));
  assert.ok(risks.has("over-adaptation"));
  assert.ok(domains.has("everyday"));
  assert.ok(domains.has("administrative"));
  assert.ok(domains.has("education"));
  assert.ok(domains.has("work"));
  assert.ok(domains.has("health"));
  assert.ok(domains.has("technical"));

  for (const scenario of scenarios) {
    assert.ok(scenario.expectedStrategies.every((strategy) => strategies.has(strategy)));
  }
});
