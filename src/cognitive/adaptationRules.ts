import type { FunctionalDimension } from "./functionalDimensions.js";

export type AdaptationStrategy =
  | "candidate-interpretation"
  | "chunk-by-meaning"
  | "clarify-material-ambiguity-only"
  | "externalize-current-state"
  | "keep-log-failure-visible"
  | "preserve-technical-tokens"
  | "reduce-manual-interface-steps"
  | "separate-method-from-result"
  | "state-assumptions-explicitly"
  | "use-progressive-disclosure";

export type AvoidanceRule =
  | "diagnosis-inference"
  | "font-benefit-claim"
  | "infantilizing-language"
  | "over-fragmentation"
  | "repeat-entire-procedure-unnecessarily"
  | "silent-technical-token-correction"
  | "unnecessary-clarification-loop";

export interface AdaptationRule {
  id: `ADR-${string}`;
  problem: string;
  functionalDimensions: FunctionalDimension[];
  interactionRisk: string;
  agentStrategy: AdaptationStrategy[];
  avoid: AvoidanceRule[];
  evidenceIds: `EVD-${string}`[];
  confidence: "low" | "moderate" | "high";
}

export const ADAPTATION_RULES: AdaptationRule[] = [
  {
    id: "ADR-001",
    problem: "User may have difficulty retaining a multi-step instruction with several constraints.",
    functionalDimensions: [
      "workingMemory.multiStepInstructionLoad",
      "workingMemory.simultaneousInformationLoad",
      "executiveFunction.sequencingLoad"
    ],
    interactionRisk: "The user may lose intermediate steps, forget constraints, or execute actions out of order.",
    agentStrategy: ["externalize-current-state", "use-progressive-disclosure", "state-assumptions-explicitly"],
    avoid: ["repeat-entire-procedure-unnecessarily", "over-fragmentation", "infantilizing-language"],
    evidenceIds: ["EVD-012", "EVD-016", "EVD-022", "EVD-023"],
    confidence: "high"
  },
  {
    id: "ADR-002",
    problem: "User wording may include spelling variability, near-word substitutions, or unstable orthography.",
    functionalDimensions: [
      "writing.spellingVariability",
      "writing.technicalTokenRisk",
      "language.lexicalAccessLoad"
    ],
    interactionRisk: "The agent may treat a formulation issue as ignorance or silently corrupt a technical token.",
    agentStrategy: ["candidate-interpretation", "preserve-technical-tokens", "clarify-material-ambiguity-only"],
    avoid: ["diagnosis-inference", "silent-technical-token-correction", "unnecessary-clarification-loop"],
    evidenceIds: ["EVD-004", "EVD-006", "EVD-007", "EVD-013"],
    confidence: "moderate"
  },
  {
    id: "ADR-003",
    problem: "Long dense responses may increase decoding and reading-speed load.",
    functionalDimensions: ["reading.decodingLoad", "reading.readingSpeedLoad", "reading.longTextLoad"],
    interactionRisk: "The user may miss logical relations, warnings, or the current action in a dense answer.",
    agentStrategy: ["chunk-by-meaning", "use-progressive-disclosure", "state-assumptions-explicitly"],
    avoid: ["over-fragmentation", "font-benefit-claim", "infantilizing-language"],
    evidenceIds: ["EVD-001", "EVD-003", "EVD-022", "EVD-025"],
    confidence: "moderate"
  },
  {
    id: "ADR-004",
    problem: "Complex syntax, abstract terms, or pronoun-heavy responses may obscure the intended meaning.",
    functionalDimensions: [
      "language.complexSyntaxLoad",
      "language.abstractVocabularyLoad",
      "language.discourseOrganizationLoad"
    ],
    interactionRisk: "The user may need to reconstruct hidden referents or implicit logical links.",
    agentStrategy: ["chunk-by-meaning", "candidate-interpretation", "state-assumptions-explicitly"],
    avoid: ["infantilizing-language", "over-fragmentation"],
    evidenceIds: ["EVD-010", "EVD-011", "EVD-012", "EVD-013"],
    confidence: "moderate"
  },
  {
    id: "ADR-005",
    problem: "Numbers, dates, units, prices, or versions may be ambiguous or difficult to manipulate.",
    functionalDimensions: [
      "numericalProcessing.quantityInterpretationLoad",
      "numericalProcessing.unitConversionLoad",
      "numericalProcessing.dateTimeAmbiguityLoad",
      "numericalProcessing.tabularDataLoad"
    ],
    interactionRisk: "The user or agent may apply the wrong unit, date order, separator convention, or calculation result.",
    agentStrategy: ["separate-method-from-result", "clarify-material-ambiguity-only", "state-assumptions-explicitly"],
    avoid: ["diagnosis-inference", "unnecessary-clarification-loop"],
    evidenceIds: ["EVD-019", "EVD-020", "EVD-021", "EVD-022"],
    confidence: "moderate"
  },
  {
    id: "ADR-006",
    problem: "A tool or UI workflow may require many manual steps, nested menus, or precision actions.",
    functionalDimensions: [
      "visuospatialMotor.interfaceNavigationLoad",
      "visuospatialMotor.precisionActionLoad",
      "visuospatialMotor.keyboardMouseSequenceLoad",
      "executiveFunction.planningLoad"
    ],
    interactionRisk: "The user may face avoidable motor, sequencing, or interface-navigation burden.",
    agentStrategy: ["reduce-manual-interface-steps", "externalize-current-state", "clarify-material-ambiguity-only"],
    avoid: ["diagnosis-inference", "infantilizing-language"],
    evidenceIds: ["EVD-014", "EVD-015", "EVD-016", "EVD-017", "EVD-018", "EVD-023"],
    confidence: "moderate"
  },
  {
    id: "ADR-007",
    problem: "A long terminal output may hide the first useful failure behind noisy logs.",
    functionalDimensions: [
      "reading.visualScanningLoad",
      "workingMemory.contextRetentionLoad",
      "executiveFunction.inhibitionOrDistractionLoad"
    ],
    interactionRisk: "The user may attend to a later success-looking line while missing the real failure.",
    agentStrategy: ["keep-log-failure-visible", "chunk-by-meaning", "externalize-current-state"],
    avoid: ["over-fragmentation", "repeat-entire-procedure-unnecessarily"],
    evidenceIds: ["EVD-022", "EVD-023", "EVD-024"],
    confidence: "moderate"
  },
  {
    id: "ADR-008",
    problem: "Clarification itself may become a cognitive burden when the agent asks broad or repeated questions.",
    functionalDimensions: ["interaction.clarificationCost", "workingMemory.contextRetentionLoad"],
    interactionRisk: "The user may need to reformulate information the agent could have inferred or retained.",
    agentStrategy: ["candidate-interpretation", "clarify-material-ambiguity-only", "externalize-current-state"],
    avoid: ["unnecessary-clarification-loop", "repeat-entire-procedure-unnecessarily", "infantilizing-language"],
    evidenceIds: ["EVD-010", "EVD-011", "EVD-012", "EVD-022"],
    confidence: "moderate"
  },
  {
    id: "ADR-009",
    problem: "Adaptation can become counterproductive when it slows an expert user or removes technical nuance.",
    functionalDimensions: ["interaction.overAdaptationRisk", "reading.longTextLoad", "executiveFunction.decisionLoad"],
    interactionRisk: "The agent may add unnecessary repetition, reduce useful density, or sound paternalistic.",
    agentStrategy: ["state-assumptions-explicitly", "use-progressive-disclosure"],
    avoid: ["over-fragmentation", "infantilizing-language", "repeat-entire-procedure-unnecessarily"],
    evidenceIds: ["EVD-022", "EVD-023", "EVD-024", "EVD-025"],
    confidence: "moderate"
  }
];

export function getRulesForDimension(dimension: FunctionalDimension): AdaptationRule[] {
  return ADAPTATION_RULES.filter((rule) => rule.functionalDimensions.includes(dimension));
}
