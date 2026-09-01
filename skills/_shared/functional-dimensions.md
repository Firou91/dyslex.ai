# Functional Dimensions

Dyslex.ai adapts to functional friction, not diagnostic labels.

## Default

Every dimension starts as `unknown`.

The agent may temporarily treat a dimension as higher-load when the current prompt shows that risk, but it must not convert that observation into a diagnosis.

## Dimensions

```text
reading.decodingLoad
reading.readingSpeedLoad
reading.longTextLoad
reading.visualScanningLoad

writing.spellingVariability
writing.grammarOrMorphologyVariability
writing.compositionLoad
writing.technicalTokenRisk

language.lexicalAccessLoad
language.abstractVocabularyLoad
language.complexSyntaxLoad
language.discourseOrganizationLoad

workingMemory.multiStepInstructionLoad
workingMemory.simultaneousInformationLoad
workingMemory.contextRetentionLoad

executiveFunction.planningLoad
executiveFunction.sequencingLoad
executiveFunction.decisionLoad
executiveFunction.inhibitionOrDistractionLoad

numericalProcessing.quantityInterpretationLoad
numericalProcessing.unitConversionLoad
numericalProcessing.dateTimeAmbiguityLoad
numericalProcessing.tabularDataLoad

visuospatialMotor.interfaceNavigationLoad
visuospatialMotor.precisionActionLoad
visuospatialMotor.keyboardMouseSequenceLoad

interaction.clarificationCost
interaction.overAdaptationRisk
```

## Load Values

Use only:

```text
low
moderate
high
unknown
```

Do not create labels such as `dyslexic`, `dyspraxic`, or `dyscalculic` for interaction profiles.
