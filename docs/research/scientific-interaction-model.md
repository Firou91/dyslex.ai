# DYSLEX.AI — Scientific Interaction Model

Date: 2026-09-01

Status: first research and architecture report before major skill rewrites.

## 1. Current Plugin State

Dyslex.ai is currently a Codex plugin that ships Agent Skills. The package is published as `@firou91/dyslex.ai`, with plugin metadata in `.codex-plugin/plugin.json` and the skill bundle in `skills/`.

Current architecture:

- `.codex-plugin/plugin.json`: plugin manifest and public listing metadata.
- `skills/`: 17 Agent Skills. All but the entry skill, `using-dyslex-ai`, have a Superpowers gate.
- `src/readability/`: local helpers for text rewriting, ambiguity detection, terminal summaries, diff summaries, and technical-token protection.
- `src/profiles/`: preset accessibility profiles (`minimal`, `balanced`, `guided`, `custom`).
- `src/hosts/` and `adapters/`: host compatibility and static adapter plans.
- `scripts/`: package, skill, plugin, and submission ZIP validation.
- `tests/`: Node test suite for readability helpers, plugin manifest validation, dependency resolution, and Superpowers gating.

The current plugin is cleanly packaged and testable, but its behavior is mostly based on practical readability rules rather than an explicit scientific model.

## 2. Problems Identified

The current rules are useful but too generic for the new objective.

Main gaps:

- No evidence registry links a rule to a cognitive mechanism or source.
- Profiles are presentation presets, not functional cognitive profiles.
- Skills use broad heuristics such as "short paragraphs", "headings", or "numbered steps" without explaining which cognitive friction they reduce.
- Current code can detect some ambiguity patterns, but it does not model why an ambiguity is risky for different functional dimensions.
- Current tests check token preservation and basic ambiguity detection, but not cognitive-load reduction, intent reconstruction, or comparative outcomes.
- The plugin does not yet distinguish clearly between diagnosis labels and functional difficulties.
- The plugin does not yet include a formal risk model for over-adaptation, infantilizing tone, or excessive fragmentation.

Important non-problem:

- The existing Superpowers gate is still valuable. It prevents Dyslex.ai from weakening the host workflow. The cognitive model should preserve this gate.

## 3. Current Skills Inventory

| Skill | Current purpose | Implicit assumptions | Scientific status |
| --- | --- | --- | --- |
| `accessible-response` | Make answers easier to scan and decode. | Shorter blocks and headings often help. | Plausible through cognitive load theory, but needs explicit criteria. |
| `accessible-superpowers` | Present Superpowers workflows accessibly. | Workflow clarity reduces confusion. | Plausible; needs mapping to working memory, sequencing, and context retention. |
| `code-explainer` | Explain code in layers. | Layering helps comprehension. | Plausible through progressive disclosure and element interactivity; not DYS-specific. |
| `context-reentry` | Resume interrupted work. | Externalized state reduces memory burden. | Strongly aligned with working-memory constraints. |
| `decision-comparator` | Compare options with stable criteria. | Stable comparison reduces decision load. | Plausible through cognitive load and executive-function support. |
| `diff-reader` | Explain diffs as added/removed/risk/tests. | Separating change types reduces misread risk. | Plausible; needs empirical validation in agent workflows. |
| `documentation-navigator` | Build reading paths through large docs. | Navigation support reduces search and memory load. | Plausible through cognitive load theory and reading-comprehension support. |
| `error-decoder` | Convert raw errors into cause, location, next check. | Error output is dense and can be misread. | Plausible; should map to working memory, lexical access, and sequencing. |
| `identifier-safety` | Preserve commands, paths, IDs, flags, URLs. | Technical tokens are high-risk data. | Strong engineering rationale; cognitive basis is error tolerance and lexical/orthographic precision. |
| `instruction-decoder` | Decode dense instructions into constraints and steps. | Explicit structure reduces omissions. | Strongly plausible through working memory and sequencing support. |
| `number-and-date-clarifier` | Clarify ambiguous numbers, dates, units, versions. | Numerical ambiguity can materially change outcomes. | Strongly aligned with dyscalculia-related and locale-related risk, but must avoid diagnosis claims. |
| `prompt-clarifier` | Ask only material clarifying questions. | Clarification can be costly and should be minimized. | Plausible through communication repair and cognitive-load reduction. |
| `spelling-and-writing-support` | Correct or reformulate writing while preserving tone. | Orthographic errors may hide intact intent. | Strongly aligned with written-language difficulty; needs better evidence mapping and uncertainty labels. |
| `task-sequencer` | Break objectives into ordered tasks. | Sequencing and explicit expected results reduce load. | Strongly plausible through working-memory and executive-function support. |
| `terminal-output-reader` | Summarize logs without hiding failures. | Logs overload attention and working memory. | Plausible; needs tests against noisy logs. |
| `typo-tolerant-intent` | Infer intent from typos or malformed wording. | Surface errors should not be treated as ignorance. | Strongly aligned with written expression, lexical access, and communication repair. |

## 4. Disorders Studied

Minimum scope from the mission:

- Dyslexia / developmental learning disorder with impairment in reading.
- Dysorthography / spelling disorder / written-language encoding difficulty.
- Dysgraphia / written expression and graphomotor production difficulty.
- Dyspraxia / developmental coordination disorder.
- Dysphasia / developmental language disorder.
- Dyscalculia / developmental learning disorder with impairment in mathematics.

Important distinction:

These labels are diagnostic or clinical categories. Dyslex.ai should not operate by assigning labels to users. The plugin should operate through observable functional dimensions, such as reading load, spelling tolerance, lexical access, working memory, sequencing, planning, numerical ambiguity, and motor/interface friction.

## 5. Evidence Base Snapshot

This first pass prioritizes reviews, meta-analyses, clinical recommendations, institutional references, and consensus papers.

### Dyslexia And Reading

Peterson and Pennington (2015) review developmental dyslexia across etiology, brain bases, neuropsychology, and social context. The review supports a multifactorial model: phonological processing is central, but oral language skills and processing speed are also relevant. This supports Dyslex.ai rules that protect precision, avoid excessive text density, and treat reading fluency as a possible friction point rather than a lack of understanding.

Swanson et al. (2003) meta-analyzed correlations among phonological awareness, rapid naming, reading, and related abilities. The results support phonological awareness and rapid automatized naming as relevant but not exclusive contributors. This warns against reducing dyslexia to one mechanism.

Berlingeri et al. (2021) systematic review and meta-analysis found that orthographic depth can moderate dyslexia manifestations. Reading speed remains a robust discriminator across European orthographies. This matters because Dyslex.ai is multilingual-facing: language and orthographic transparency can change the likely friction.

Georgiou et al. (2021) meta-analysis found orthographic knowledge deficits in dyslexia, especially versus chronological-age controls. This supports preserving and explicitly checking technical tokens, similar identifiers, package names, and paths.

Galuschka and Schulte-Korne (2016) reviewed diagnosis and treatment of reading and spelling disorders. It supports reading and spelling as distinct but frequently related targets, and highlights comorbidities. Dyslex.ai should therefore avoid assuming that a spelling issue means a reading issue, or the reverse.

### Dysorthography, Spelling, And Written Expression

The English-language literature more often uses "spelling disorder", "written language disorder", or "specific learning disorder with impairment in written expression" than "dysorthography".

ASHA's Written Language Disorders Practice Portal defines written-language disorder as impairments in fluent word reading, reading comprehension, spelling, and/or written expression. It emphasizes that interventions should balance word-level decoding/encoding and sentence/discourse-level comprehension and composition.

Galuschka et al. (2020), summarized in the ASHA Evidence Map, found spelling interventions for learners with dyslexia or spelling deficits improved spelling and reading outcomes, with phonics, morphological, and orthographic interventions all showing effects. Dyslex.ai is not an intervention or treatment, but the evidence supports treating spelling errors as linguistically meaningful, not random noise.

Broc et al. (2021) scoping review of spelling errors in developmental language disorder indicates that phonological representations, morphological awareness, and reading skills should be considered when evaluating spelling performance. This supports distinguishing typo-level correction from deeper uncertainty about intended terms.

McCloskey and Rapp (2017) propose a framework for developmental dysgraphia covering spelling and handwriting deficits, grounded in normal cognitive writing mechanisms. They emphasize heterogeneity. This supports a functional model that separates spelling, orthographic working memory, written composition, and motor output.

Chung et al. (2020) also describes dysgraphia as heterogeneous and variably defined, with possible handwriting, spacing, spelling, grammar, and composition impacts. This is a caution against treating "dysgraphia" as a single plugin behavior.

### Developmental Language Disorder / Dysphasia

Bishop et al. (2017) CATALISE consensus recommends "developmental language disorder" for language difficulties with functional impairment and poor prognosis not associated with a known biomedical etiology. It explicitly allows co-occurrence with other neurodevelopmental disorders. This supports Dyslex.ai's non-diagnostic, function-first design.

ASHA's Spoken Language Disorders Practice Portal describes persistent difficulties across phonology, morphology, syntax, semantics, and pragmatics. It also notes that spoken language disorders can persist and change over time, and that reading/writing problems frequently co-occur.

Niu et al. (2024) systematic review and meta-analysis found substantially poorer verbal working-memory performance in children with developmental language disorder across several verbal working-memory tasks. This strongly supports strategies that reduce the need to retain multi-step verbal information.

Jones and Brandt (2018) meta-analysis on auditory lexical decisions in developmental language disorder supports lexical-processing difficulty as a relevant mechanism. For Dyslex.ai, this maps to word-finding issues, near-word substitutions, vague terms, and indirect descriptions.

Complex syntax reviews in DLD indicate that object relatives, wh-questions, non-canonical word order, passives, and other complex structures can be difficult, with grammatical and/or processing accounts. Dyslex.ai should reduce unnecessary syntactic complexity when it does not carry technical value.

### Developmental Coordination Disorder / Dyspraxia

Blank et al. (2019) provide international clinical practice recommendations for developmental coordination disorder. DCD affects motor coordination and participation, and handwriting can be a particular issue. Their guidance also discusses keyboarding and technology as potential accommodations, but not as universally sufficient.

Subara-Zukic et al. (2022) systematic review and meta-analysis reports deficits in visual-motor mapping, cognitive-motor integration, practice/context-dependent motor learning, internal modeling, and movement variability. This supports agent behavior that reduces unnecessary manual navigation, nested UI steps, and precision demands when safe.

Lachambre et al. (2021) systematic review reports weaknesses in inhibitory control, working memory, planning, nonverbal fluency, and general executive functioning in children with DCD, with comorbidity influencing some results. Dyslex.ai should treat motor/interface support as potentially related to planning and sequencing, not only physical movement.

Barnett and Stuart (2024) review typing skill in developmental disorders and note that typing includes language, perceptual, motor, and attentional components. Khoury-Shaheen and Weintraub (2026) found insufficient evidence that keyboarding is a universally effective accommodation for DCD-related handwriting speed. This prevents an over-simple "just type instead" rule.

### Dyscalculia And Numerical Processing

Kucian and von Aster (2015) review developmental dyscalculia and describe it as impairment in number processing and calculation, with everyday and academic consequences.

Mishra and Khan (2023) systematic review distinguishes domain-general and domain-specific cognitive correlates. It identifies visuospatial working memory and symbolic number processing as strong predictors of math ability in children with dyscalculia.

Menon (2016) reviews working memory in math learning and dyscalculia, emphasizing that working memory affects both foundational number knowledge and later problem solving.

Mazzocco et al. (2011) found evidence for approximate number system acuity differences in mathematical learning disability, while other work argues for symbolic-number access deficits or developmental changes. Dyslex.ai should therefore avoid presenting one dyscalculia mechanism as settled.

### Cognitive Load, Working Memory, And Interaction Design

Sweller, van Merrienboer, and Paas (2019) summarize cognitive load theory. The core practical point for Dyslex.ai is that novel information must pass through limited working memory before becoming usable long-term knowledge. Instructions, error logs, and agent workflows often force the user to hold too many interacting elements simultaneously.

Hollender et al. (2010) reviews cognitive load theory in human-computer interaction and distinguishes load caused by instructional design from load caused by software usage. This is directly relevant to agent workflows: the agent can reduce both textual load and tool/interface load.

Duran et al. (2022) maps cognitive load theory in computing education and notes that CLT is frequently cited but often not measured rigorously. Dyslex.ai should therefore test cognitive-load claims instead of assuming that a design is better because it feels clearer.

Azzarello et al. (2026) meta-analysis found no consistent reliable effect of dyslexia-friendly fonts on reading speed or accuracy in dyslexic children. Dyslex.ai should not claim special fonts as a scientifically established solution.

## 6. Scientific Controversies And Cautions

| Topic | Caution for Dyslex.ai |
| --- | --- |
| Dyslexia mechanism | Phonological processing is important, but not the only mechanism. Avoid single-cause rules. |
| Orthographic depth | Reading difficulties can vary by language and writing system. Avoid English-only assumptions. |
| Dysgraphia definition | The term can refer to spelling, handwriting, spatial layout, grammar, or composition. Use functional dimensions. |
| DLD terminology | DLD is heterogeneous and not a sharply bounded syndrome. Do not infer diagnosis from prompt style. |
| Dyscalculia mechanism | Number sense, symbolic number processing, arithmetic fact retrieval, and working memory may all matter. Mark confidence per mechanism. |
| Keyboarding as accommodation | Typing can help some users, but it is not automatically easier. Do not overprescribe. |
| Dyslexia-friendly fonts | Current meta-analytic evidence does not support a consistent benefit. Do not market font changes as evidence-based. |
| Neuroimaging findings | Brain differences do not automatically imply interface recommendations. Avoid pseudo-neuroscience. |
| User preferences | Preferences can be useful, but they are not diagnoses and not scientific proof. |

## 7. Functional Model Proposal

Dyslex.ai should move from diagnostic labels to functional dimensions.

Candidate dimensions:

```yaml
reading:
  decoding_load: low | moderate | high | unknown
  reading_speed_load: low | moderate | high | unknown
  long_text_load: low | moderate | high | unknown
  visual_scanning_load: low | moderate | high | unknown

writing:
  spelling_variability: low | moderate | high | unknown
  grammar_or_morphology_variability: low | moderate | high | unknown
  composition_load: low | moderate | high | unknown
  technical_token_risk: low | moderate | high | unknown

language:
  lexical_access_load: low | moderate | high | unknown
  abstract_vocabulary_load: low | moderate | high | unknown
  complex_syntax_load: low | moderate | high | unknown
  discourse_organization_load: low | moderate | high | unknown

working_memory:
  multi_step_instruction_load: low | moderate | high | unknown
  simultaneous_information_load: low | moderate | high | unknown
  context_retention_load: low | moderate | high | unknown

executive_function:
  planning_load: low | moderate | high | unknown
  sequencing_load: low | moderate | high | unknown
  decision_load: low | moderate | high | unknown
  inhibition_or_distraction_load: low | moderate | high | unknown

numerical_processing:
  quantity_interpretation_load: low | moderate | high | unknown
  unit_conversion_load: low | moderate | high | unknown
  date_time_ambiguity_load: low | moderate | high | unknown
  tabular_data_load: low | moderate | high | unknown

visuospatial_motor:
  interface_navigation_load: low | moderate | high | unknown
  precision_action_load: low | moderate | high | unknown
  keyboard_mouse_sequence_load: low | moderate | high | unknown

interaction:
  clarification_cost: low | moderate | high | unknown
  prefers_progressive_disclosure: true | false | unknown
  prefers_state_externalization: true | false | unknown
  over_adaptation_risk: low | moderate | high | unknown
```

Rules:

- Unknown must be the default.
- The model must not store or infer diagnostic labels.
- A user request can temporarily raise a functional dimension for the current interaction.
- Repeated explicit user preferences can tune behavior, but should remain preferences, not diagnoses.

## 8. Mechanism To Adaptation Matrix

| Trouble or difficulty | Cognitive mechanism | Human-AI friction | Potential adaptation | Evidence level |
| --- | --- | --- | --- | --- |
| Dyslexia / reading difficulty | Phonological processing, orthographic knowledge, reading fluency, rapid naming, processing speed | Long dense output becomes slow or error-prone to decode | Use meaningful chunks, preserve logical relations, avoid unnecessary syntactic density, keep technical tokens exact | Moderate to high for mechanism; moderate for adaptation |
| Dysorthography / spelling difficulty | Phonological, orthographic, morphological encoding; written-language variability | User prompt contains misspellings, near words, inconsistent spelling | Infer likely intent from context; correct silently only when meaning is stable; ask only for material ambiguity | Moderate |
| Dysgraphia / written expression difficulty | Orthographic working memory, spelling retrieval, graphomotor or composition load | Prompt may be short, fragmented, disordered, or hard to type | Reconstruct intent; do not penalize writing form; offer structured interpretation before asking user to rewrite | Moderate for mechanism; low to moderate for AI-specific adaptation |
| Developmental language disorder / dysphasia | Morphosyntax, semantics, lexical access, pragmatics, verbal working memory | User may use vague words, word-finding substitutions, indirect descriptions, or struggle with complex responses | Restate likely interpretation; explain abstract terms only when needed; reduce unnecessary pronouns; use repair questions with options | Moderate to high |
| Working-memory load | Limited capacity for novel interacting elements | User loses steps, constraints, or previous decisions | Externalize state; keep "done / current / next" visible; avoid requiring the user to remember earlier values | High for mechanism; moderate for agent adaptation |
| Processing speed | Slower decoding or naming can increase time cost | Fast-moving or very dense exchanges become overwhelming | Pace information; avoid flooding multiple decisions; separate urgent from optional | Moderate |
| Sequencing and planning difficulty | Executive-function and ordering load | Steps are done out of order or constraints are missed | Number only ordered steps; keep dependencies explicit; state expected result per step | Moderate |
| Dyscalculia / numerical difficulty | Symbolic number processing, visuospatial working memory, arithmetic fact retrieval, quantity representation | Dates, units, versions, percentages, and tables are misread | Make units explicit; show calculation steps; avoid locale ambiguity; separate method from result | Moderate |
| Dyspraxia / DCD-related interaction | Visual-motor mapping, cognitive-motor integration, planning, fine motor load | Nested menus, precise clicks, and long UI sequences create avoidable burden | Agent performs safe intermediate actions; ask only for high-impact decisions; reduce manual precision requirements | Moderate for DCD mechanisms; low to moderate for AI-agent adaptation |
| Cognitive load in tools | Intrinsic/extraneous load; element interactivity | Tool workflows require maintaining too many interface and task elements | Reduce extraneous tool steps; group related actions; summarize state after tool actions | High for CLT; low to moderate for agent-specific evidence |
| Over-adaptation risk | Excessive simplification or repetition can add load | User is slowed down, patronized, or loses technical nuance | Use adaptive intensity; keep technical precision; let user override verbosity | High as design risk; empirical validation needed |

## 9. Consequences For Human-AI Interaction

### User To AI

The agent should treat imperfect form as data, not as evidence of ignorance.

Expected behaviors:

- Infer likely intent from context when safe.
- Preserve technical tokens exactly.
- Distinguish spelling noise from meaning-changing ambiguity.
- Offer a candidate interpretation instead of asking the user to rewrite.
- Avoid asking broad questions such as "Can you clarify?" when two concrete interpretations can be listed.
- Keep the user's technical level based on context and demonstrated knowledge, not spelling quality.

### AI To User

The agent should reduce avoidable processing burden while preserving rigor.

Expected behaviors:

- Keep logical relations explicit.
- Use short paragraphs when they reduce decoding load.
- Use numbered steps only when order matters.
- Avoid nested bullets unless hierarchy matters.
- Use stable labels like `Goal`, `Current step`, `Decision`, `Risk`, and `Next action`.
- Repeat critical context only when it reduces memory load, not as filler.
- Separate facts, assumptions, hypotheses, and user choices.

### Agent Tool Use

The agent can reduce friction by doing safe intermediate work itself.

Expected behaviors:

- Do not make the user manually perform long sequences that the agent can safely execute.
- Ask approval before destructive, external, costly, or irreversible actions.
- After tool use, summarize what changed and what remains.
- In UI workflows, ask for meaningful decisions, not mechanical navigation confirmations.

## 10. Proposed Architecture

The project should gain a separate knowledge layer:

```text
docs/research/
  scientific-interaction-model.md
  evidence-registry.md
  validation-scenarios.md

src/cognitive/
  functionalDimensions.ts
  evidenceLevels.ts
  interactionRisks.ts
  adaptationRules.ts
  profileState.ts

skills/
  _shared/
    scientific-boundaries.md
    functional-dimensions.md
    evidence-levels.md
```

Rationale:

- `docs/research/` keeps human-readable traceability.
- `src/cognitive/` gives tests a structured model to validate.
- `skills/_shared/` prevents each skill from inventing its own medical boundaries and evidence language.

The final folder structure can be adjusted after implementation planning, but the key separation should remain:

```text
scientific knowledge
  -> functional model
  -> interaction risk
  -> adaptation strategy
  -> skill behavior
```

## 11. Skills To Create

Potential new skills:

| Skill | Purpose |
| --- | --- |
| `functional-profile-adapter` | Adapt behavior from observable functional needs without diagnostic inference. |
| `cognitive-load-manager` | Manage simultaneous information, progressive disclosure, and state externalization. |
| `communication-repair` | Reconstruct user intent from incomplete, disordered, or typo-heavy prompts. |
| `agentic-action-reducer` | Reduce manual UI/tool burden when the agent can safely act. |
| `evidence-boundary-checker` | Prevent medical claims, pseudo-neuroscience, and unsupported adaptation rules. |

These should not all be created automatically. The implementation plan should decide whether each deserves a separate skill or should be merged into existing skills.

## 12. Skills To Modify

High priority:

- `accessible-response`: replace generic readability rules with cognitive-load and comprehension rules.
- `typo-tolerant-intent`: add lexical-access, orthographic, and communication-repair logic.
- `prompt-clarifier`: use "candidate interpretation + minimal confirmation" as the default for ambiguous prompts.
- `instruction-decoder`: map instructions to working memory, sequencing, constraints, and expected results.
- `task-sequencer`: externalize state more explicitly and include dependency/load markers.
- `number-and-date-clarifier`: connect ambiguity handling to numerical processing without diagnosis language.
- `context-reentry`: become the reference skill for context retention and externalized conversation state.
- `accessible-superpowers`: align Superpowers presentation with the functional model.

Medium priority:

- `error-decoder`, `terminal-output-reader`, `diff-reader`, and `code-explainer`: add cognitive-load and technical-token risk annotations.
- `documentation-navigator`: add reading-path strategy based on document density, prerequisites, and user context.
- `spelling-and-writing-support`: separate correction, intended meaning, uncertainty, and tone preservation more rigorously.

## 13. Skills To Delete Or Merge

No immediate deletion is recommended before tests.

Potential future merges:

- `accessible-response` and parts of `spelling-and-writing-support` may share a common presentation strategy.
- `prompt-clarifier`, `typo-tolerant-intent`, and a future `communication-repair` skill may need clearer boundaries.
- `task-sequencer`, `context-reentry`, and a future `cognitive-load-manager` may share a state-externalization model.

Deletion should happen only after comparative tests show duplicated or conflicting behavior.

## 14. Test Strategy

The current tests should be expanded from helper correctness to interaction behavior.

Minimum scenario groups:

1. Severe spelling and typo noise.
2. Missing words and incomplete sentence fragments.
3. Disordered multi-goal prompts.
4. Dense instructions with constraints and exceptions.
5. Ambiguous pronouns and references.
6. Numeric/date/unit ambiguity.
7. Long terminal output with hidden first error.
8. Tool workflow requiring many manual UI steps.
9. User correction after misunderstanding.
10. Over-adaptation risk with an expert user asking for speed.

Evaluation dimensions:

- intent recovery;
- preservation of technical tokens;
- number of unnecessary clarification questions;
- factual and technical precision;
- cognitive load proxy: number of simultaneous decisions, nested levels, and unrecalled dependencies;
- continuity: whether prior choices and constraints are retained;
- autonomy: whether the user keeps meaningful control;
- tone: no infantilization or medical labeling.

Comparative method:

```text
agent standard
vs
agent + dyslex.ai
```

The comparison should use the same prompt fixtures and a rubric-based judge. It should not assume that Dyslex.ai is better; it must measure whether the plugin reduces friction without losing precision.

## 15. Medical And Scientific Limits

Dyslex.ai must not:

- diagnose a disorder;
- infer that a user has dyslexia, dysgraphia, DLD, DCD, dyscalculia, ADHD, or any other condition;
- recommend medical treatment;
- claim therapeutic benefit;
- imply that readability changes are clinical interventions;
- claim that a font, color, or layout is scientifically validated unless the evidence supports that exact claim;
- derive UX rules directly from neuroimaging findings without task-level evidence.

Allowed framing:

- "This may reduce working-memory load."
- "This preserves technical precision while reducing ambiguity."
- "This adaptation is based on a functional difficulty, not a diagnosis."
- "Evidence is insufficient; treat this as a user preference or hypothesis."

## 16. Recommended Next Architecture Decision

Recommended path:

1. Keep the existing 16 skills for compatibility.
2. Add a shared cognitive model and evidence vocabulary.
3. Rewrite skill rules incrementally around functional dimensions.
4. Add tests before changing behavior.
5. Add scenario fixtures and a comparison rubric.
6. Only then merge or split skills.

Do not create a diagnosis-based profile system.

Do not make "dyslexic mode", "dyspraxic mode", or "dyscalculic mode".

Use function-first states such as:

```text
high multi-step instruction load
high numeric ambiguity risk
high technical-token risk
high context-retention need
high lexical-access uncertainty
```

## 17. Initial Evidence Registry

| ID | Source | Type | Useful conclusion | Limits | Confidence |
| --- | --- | --- | --- | --- | --- |
| EVD-001 | Peterson & Pennington, 2015, Annual Review of Clinical Psychology, DOI: 10.1146/annurev-clinpsy-032814-112842 | Review | Dyslexia is multifactorial; phonological processing, oral language, and processing speed are relevant. | Review, not AI-specific. | High for mechanisms; medium for adaptation. |
| EVD-002 | Swanson et al., 2003, Review of Educational Research, DOI: 10.3102/00346543073004407 | Meta-analysis | Phonological awareness and rapid naming relate to reading, but not as exclusive explanations. | Correlational evidence. | Moderate. |
| EVD-003 | Berlingeri et al., 2021, Neuroscience & Biobehavioral Reviews, DOI: 10.1016/j.neubiorev.2021.04.028 | Systematic review/meta-analysis | Orthographic depth and age affect dyslexia profiles; fluency remains important. | Mostly reading tasks, not agent interaction. | Moderate. |
| EVD-004 | Georgiou et al., 2021, Annals of Dyslexia, DOI: 10.1007/s11881-021-00220-6 | Meta-analysis | Orthographic knowledge deficits are relevant in dyslexia. | Heterogeneity by task level. | Moderate to high. |
| EVD-005 | Galuschka & Schulte-Korne, 2016, Deutsches Arzteblatt International, DOI: 10.3238/arztebl.2016.0279, PMID: 27159142 | Review/consensus | Reading and spelling disorders require careful diagnosis and may co-occur with other conditions. | Clinical focus; not AI-specific. | High for caution. |
| EVD-006 | Galuschka et al., 2020, Educational Psychologist; ASHA Evidence Map summary | Systematic review/meta-analysis | Phonics, morphological, and orthographic spelling interventions show positive effects. | Treatment evidence, not plugin evidence. | Moderate. |
| EVD-007 | ASHA Written Language Disorders Practice Portal | Institutional clinical reference | Written-language disorders can affect decoding, comprehension, spelling, and expression. | Practice portal; pediatric scope. | High for classification and domains. |
| EVD-008 | McCloskey & Rapp, 2017, Cognitive Neuropsychology, DOI: 10.1080/02643294.2017.1369016, PMID: 28906176 | Review/framework | Developmental dysgraphia is heterogeneous across spelling and handwriting mechanisms. | Research field still limited. | Moderate. |
| EVD-009 | Chung et al., 2020, Translational Pediatrics, DOI: 10.21037/tp.2019.11.01, PMID: 32206583 | Review | Dysgraphia definitions vary and may include handwriting, spacing, spelling, grammar, and composition. | Broad clinical review. | Moderate. |
| EVD-010 | Bishop et al., 2017, Journal of Child Psychology and Psychiatry, DOI: 10.1111/jcpp.12721, PMID: 28369935 | Delphi consensus | DLD terminology emphasizes functional impairment and heterogeneity. | Pediatric clinical terminology. | High. |
| EVD-011 | ASHA Spoken Language Disorders Practice Portal | Institutional clinical reference | Language disorders can involve phonology, morphology, syntax, semantics, pragmatics, literacy, and executive-function variability. | Pediatric scope. | High for domains. |
| EVD-012 | Niu et al., 2024, Frontiers in Neuroscience, DOI: 10.3389/fnins.2024.1390987, PMID: 39188807 | Systematic review/meta-analysis | Verbal working-memory deficits are robust in DLD samples. | Child studies; not every DLD user has this profile. | High for mechanism. |
| EVD-013 | Jones & Brandt, 2018, Journal of Speech, Language, and Hearing Research, DOI: 10.1044/2018_JSLHR-L-17-0447, PMID: 29984371 | Meta-analysis | Lexical processing can be impaired in DLD. | Auditory lexical decision focus. | Moderate. |
| EVD-014 | Blank et al., 2019, Developmental Medicine & Child Neurology, DOI: 10.1111/dmcn.14132, PMID: 30671947 | International clinical recommendations | DCD affects motor participation; handwriting and technology accommodations require careful task-oriented consideration. | Clinical recommendations; not AI-specific. | High for DCD guidance. |
| EVD-015 | Subara-Zukic et al., 2022, Neuroscience & Biobehavioral Reviews, DOI: 10.1016/j.neubiorev.2022.104456, PMID: 35153960 | Systematic review/meta-analysis | DCD involves visual-motor mapping, cognitive-motor integration, motor learning, and movement variability. | Heterogeneous tasks. | Moderate to high. |
| EVD-016 | Lachambre et al., 2021, PLoS ONE, DOI: 10.1371/journal.pone.0252043, PMID: 34086687 | Systematic review | DCD samples show weaknesses in inhibition, working memory, planning, and executive functioning; comorbidity matters. | Heterogeneous and comorbidity-sensitive. | Moderate. |
| EVD-017 | Barnett & Stuart, 2024, Current Developmental Disorders Reports, DOI: 10.1007/s40474-024-00298-8 | Review | Typing combines language, perceptual, motor, and attentional components. | Selected literature review. | Moderate. |
| EVD-018 | Khoury-Shaheen & Weintraub, 2026, Reading and Writing, DOI: 10.1007/s11145-025-10694-0 | Empirical study | Keyboarding is not automatically an effective accommodation for slow handwriting in DCD. | Small sample; school-age students. | Low to moderate. |
| EVD-019 | Kucian & von Aster, 2015, European Journal of Pediatrics, DOI: 10.1007/s00431-014-2455-7, PMID: 25529864 | Review | Dyscalculia affects number processing and calculation. | Review; heterogeneous mechanisms. | Moderate. |
| EVD-020 | Mishra & Khan, 2023, Child Neuropsychology, DOI: 10.1080/09297049.2022.2147914, PMID: 36440471 | Systematic review | Visuospatial working memory and symbolic number processing are strong predictors in dyscalculia research. | Child studies; causal interpretation limited. | Moderate. |
| EVD-021 | Menon, 2016, Current Opinion in Behavioral Sciences, DOI: 10.1016/j.cobeha.2016.05.014 | Review | Working memory influences math learning and dyscalculia-related problem solving. | Review, not interface-specific. | Moderate. |
| EVD-022 | Sweller, van Merrienboer & Paas, 2019, Educational Psychology Review, DOI: 10.1007/s10648-019-09465-5 | Review | Working memory is capacity- and duration-limited for novel information; design can reduce unnecessary load. | Instructional-design theory, not DYS-specific. | High for cognitive-load basis. |
| EVD-023 | Hollender et al., 2010, Computers in Human Behavior, DOI: 10.1016/j.chb.2010.05.031 | Review | Cognitive load theory can be integrated with HCI; software usage can add extraneous load. | Review; not agent-specific. | Moderate. |
| EVD-024 | Duran et al., 2022, ACM TOCE, DOI: 10.1145/3483843 | Systematic mapping review | CLT is often cited in computing education, but measurement is often weak. | Computing education, not general HCI. | Moderate for validation caution. |
| EVD-025 | Azzarello et al., 2026, Annals of Dyslexia, DOI: 10.1007/s11881-026-00389-8, PMID: 42536336 | Meta-analysis | Dyslexia-friendly fonts show no consistent reliable reading-performance benefit. | Recent; font-specific. | Moderate to high against font claims. |

## 18. Source Links

Evidence registry links:

| ID | Source links |
| --- | --- |
| EVD-001 | [Article page](https://www.annualreviews.org/content/journals/10.1146/annurev-clinpsy-032814-112842), [DOI](https://doi.org/10.1146/annurev-clinpsy-032814-112842) |
| EVD-002 | [Article page](https://journals.sagepub.com/doi/10.3102/00346543073004407), [DOI](https://doi.org/10.3102/00346543073004407) |
| EVD-003 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/33982221/), [DOI](https://doi.org/10.1016/j.neubiorev.2021.04.028) |
| EVD-004 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/33712993/), [DOI](https://doi.org/10.1007/s11881-021-00220-6) |
| EVD-005 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/27159142/), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4985523/), [DOI](https://doi.org/10.3238/arztebl.2016.0279) |
| EVD-006 | [ASHA Evidence Map summary](https://apps.asha.org/EvidenceMaps/Articles/ArticleSummary/441c03c4-321e-43d6-9bb7-c0e2b6bbfd10) |
| EVD-007 | [ASHA Written Language Disorders Practice Portal](https://www.asha.org/practice-portal/clinical-topics/written-language-disorders) |
| EVD-008 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/28906176/), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6238209/), [DOI](https://doi.org/10.1080/02643294.2017.1369016) |
| EVD-009 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/32206583/), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7082241/), [DOI](https://doi.org/10.21037/tp.2019.11.01) |
| EVD-010 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/28369935/), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5638113/), [DOI](https://doi.org/10.1111/jcpp.12721) |
| EVD-011 | [ASHA Spoken Language Disorders Practice Portal](https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/) |
| EVD-012 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/39188807/), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11345193/), [DOI](https://doi.org/10.3389/fnins.2024.1390987) |
| EVD-013 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/29984371/), [DOI](https://doi.org/10.1044/2018_JSLHR-L-17-0447) |
| EVD-014 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/30671947/), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6850610/), [DOI](https://doi.org/10.1111/dmcn.14132) |
| EVD-015 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/35153960/), [DOI](https://doi.org/10.1016/j.neubiorev.2022.104456) |
| EVD-016 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/34086687/), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8177544/), [DOI](https://doi.org/10.1371/journal.pone.0252043) |
| EVD-017 | [Article page](https://link.springer.com/article/10.1007/s40474-024-00298-8), [DOI](https://doi.org/10.1007/s40474-024-00298-8) |
| EVD-018 | [Article page](https://link.springer.com/article/10.1007/s11145-025-10694-0), [DOI](https://doi.org/10.1007/s11145-025-10694-0) |
| EVD-019 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/25529864/), [DOI](https://doi.org/10.1007/s00431-014-2455-7) |
| EVD-020 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/36440471/), [DOI](https://doi.org/10.1080/09297049.2022.2147914) |
| EVD-021 | [DOI](https://doi.org/10.1016/j.cobeha.2016.05.014) |
| EVD-022 | [Article page](https://link.springer.com/article/10.1007/s10648-019-09465-5), [DOI](https://doi.org/10.1007/s10648-019-09465-5) |
| EVD-023 | [Article page](https://www.sciencedirect.com/science/article/pii/S0747563210001606), [DOI](https://doi.org/10.1016/j.chb.2010.05.031) |
| EVD-024 | [Article page](https://dl.acm.org/doi/10.1145/3483843), [DOI](https://doi.org/10.1145/3483843) |
| EVD-025 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/42536336/), [DOI](https://doi.org/10.1007/s11881-026-00389-8) |

Classification and institutional references:

| Reference | Link |
| --- | --- |
| ICD-11 MMS Browser | [WHO ICD-11 browser](https://icd.who.int/browse/2026-01/mms/en) |
| ICD-11 releases | [WHO ICD-11 releases](https://icd.who.int/browse/releases/mms/en) |
| ASHA Written Language Disorders | [Practice Portal](https://www.asha.org/practice-portal/clinical-topics/written-language-disorders) |
| ASHA Spoken Language Disorders | [Practice Portal](https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/) |

## 19. Research Gaps

Evidence is currently insufficient for these claims:

- "A fixed response template is universally better for dyslexic users."
- "More bullets are always more accessible."
- "Shorter text is always cognitively easier."
- "A dyslexia-friendly font materially improves reading in AI chats."
- "Typing is always easier than handwriting or manual input for DCD."
- "A single Dyslex.ai profile can represent a diagnostic category."
- "Any AI-specific adaptation has proven outcome benefits for DYS users."

These should remain hypotheses or user preferences until tested.

## 20. Immediate Implementation Recommendation

Next implementation should be split into phases:

1. Add structured evidence and functional-dimension types.
2. Add scenario fixtures and rubric tests.
3. Update shared skill language for medical boundaries and evidence confidence.
4. Rewrite the highest-impact skills first: `prompt-clarifier`, `typo-tolerant-intent`, `instruction-decoder`, `task-sequencer`, `accessible-response`, `number-and-date-clarifier`.
5. Re-run local tests and Codex plugin smoke tests.
6. Only after test evidence, decide whether to create or merge skills.

This report is the first gate. Major architectural changes should start only after review.
