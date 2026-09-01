export type FunctionalLoad = "low" | "moderate" | "high" | "unknown";

export type FunctionalDimension =
  | "reading.decodingLoad"
  | "reading.readingSpeedLoad"
  | "reading.longTextLoad"
  | "reading.visualScanningLoad"
  | "writing.spellingVariability"
  | "writing.grammarOrMorphologyVariability"
  | "writing.compositionLoad"
  | "writing.technicalTokenRisk"
  | "language.lexicalAccessLoad"
  | "language.abstractVocabularyLoad"
  | "language.complexSyntaxLoad"
  | "language.discourseOrganizationLoad"
  | "workingMemory.multiStepInstructionLoad"
  | "workingMemory.simultaneousInformationLoad"
  | "workingMemory.contextRetentionLoad"
  | "executiveFunction.planningLoad"
  | "executiveFunction.sequencingLoad"
  | "executiveFunction.decisionLoad"
  | "executiveFunction.inhibitionOrDistractionLoad"
  | "numericalProcessing.quantityInterpretationLoad"
  | "numericalProcessing.unitConversionLoad"
  | "numericalProcessing.dateTimeAmbiguityLoad"
  | "numericalProcessing.tabularDataLoad"
  | "visuospatialMotor.interfaceNavigationLoad"
  | "visuospatialMotor.precisionActionLoad"
  | "visuospatialMotor.keyboardMouseSequenceLoad"
  | "interaction.clarificationCost"
  | "interaction.overAdaptationRisk";

export interface FunctionalState {
  reading: {
    decodingLoad: FunctionalLoad;
    readingSpeedLoad: FunctionalLoad;
    longTextLoad: FunctionalLoad;
    visualScanningLoad: FunctionalLoad;
  };
  writing: {
    spellingVariability: FunctionalLoad;
    grammarOrMorphologyVariability: FunctionalLoad;
    compositionLoad: FunctionalLoad;
    technicalTokenRisk: FunctionalLoad;
  };
  language: {
    lexicalAccessLoad: FunctionalLoad;
    abstractVocabularyLoad: FunctionalLoad;
    complexSyntaxLoad: FunctionalLoad;
    discourseOrganizationLoad: FunctionalLoad;
  };
  workingMemory: {
    multiStepInstructionLoad: FunctionalLoad;
    simultaneousInformationLoad: FunctionalLoad;
    contextRetentionLoad: FunctionalLoad;
  };
  executiveFunction: {
    planningLoad: FunctionalLoad;
    sequencingLoad: FunctionalLoad;
    decisionLoad: FunctionalLoad;
    inhibitionOrDistractionLoad: FunctionalLoad;
  };
  numericalProcessing: {
    quantityInterpretationLoad: FunctionalLoad;
    unitConversionLoad: FunctionalLoad;
    dateTimeAmbiguityLoad: FunctionalLoad;
    tabularDataLoad: FunctionalLoad;
  };
  visuospatialMotor: {
    interfaceNavigationLoad: FunctionalLoad;
    precisionActionLoad: FunctionalLoad;
    keyboardMouseSequenceLoad: FunctionalLoad;
  };
  interaction: {
    clarificationCost: FunctionalLoad;
    overAdaptationRisk: FunctionalLoad;
  };
}

export const DEFAULT_FUNCTIONAL_STATE: FunctionalState = {
  reading: {
    decodingLoad: "unknown",
    readingSpeedLoad: "unknown",
    longTextLoad: "unknown",
    visualScanningLoad: "unknown"
  },
  writing: {
    spellingVariability: "unknown",
    grammarOrMorphologyVariability: "unknown",
    compositionLoad: "unknown",
    technicalTokenRisk: "unknown"
  },
  language: {
    lexicalAccessLoad: "unknown",
    abstractVocabularyLoad: "unknown",
    complexSyntaxLoad: "unknown",
    discourseOrganizationLoad: "unknown"
  },
  workingMemory: {
    multiStepInstructionLoad: "unknown",
    simultaneousInformationLoad: "unknown",
    contextRetentionLoad: "unknown"
  },
  executiveFunction: {
    planningLoad: "unknown",
    sequencingLoad: "unknown",
    decisionLoad: "unknown",
    inhibitionOrDistractionLoad: "unknown"
  },
  numericalProcessing: {
    quantityInterpretationLoad: "unknown",
    unitConversionLoad: "unknown",
    dateTimeAmbiguityLoad: "unknown",
    tabularDataLoad: "unknown"
  },
  visuospatialMotor: {
    interfaceNavigationLoad: "unknown",
    precisionActionLoad: "unknown",
    keyboardMouseSequenceLoad: "unknown"
  },
  interaction: {
    clarificationCost: "unknown",
    overAdaptationRisk: "unknown"
  }
};

export function setFunctionalLoad(
  state: FunctionalState,
  dimension: FunctionalDimension,
  load: FunctionalLoad
): FunctionalState {
  const [group, key] = dimension.split(".") as [keyof FunctionalState, string];
  return {
    ...state,
    [group]: {
      ...state[group],
      [key]: load
    }
  };
}
