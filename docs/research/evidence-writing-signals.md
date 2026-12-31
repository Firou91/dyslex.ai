# Evidence: Reading What A Person Wrote Or Dictated

Date: 2026-12-26

Status: source review written before the `using-dyslex-ai` skill. Since then, only the rule on two opposite meanings was tried, on invented messages (`evals/`), never with the people concerned.

## 1. Question And Scope

What does published research say about the way dyslexic, dyspraxic, autistic or ADHD people, or people with a developmental language disorder, express themselves in writing, so that an AI reads their message correctly?

In our own small trial, a recent AI understood heavily misspelled French without help. This file therefore looks mainly for what stays ambiguous even for a good reader: see sections 9 and 10.

This file describes messages, never people. The errors below also come from people with no diagnosis (SIG-04), a phone keyboard, a second language or haste. Nothing here may be used to guess a condition from a text. It makes no diagnosis and no medical claim. Sources already used in `scientific-interaction-model.md` are not repeated.

This is a targeted search, not a systematic review. "We found no study" means "not found in this search".

## 2. How To Read This File

**Study result and AI rule are kept apart.** Each entry says what the study shows, then what we infer. The inference is ours, not the authors'.

**Confidence is about the AI rule, not about the quality of the study.**

- `moderate`: measured in a comparison, close to the situation of an AI reading a message, but not tested on our rule.
- `low`: self-reports, a distant task, a second-hand result, or only the abstract was read.
- `high`: not used. No source tests one of our rules with the people concerned.

**What was read** is stated for every source. *Read directly* means that the text extracted from the article or PDF was read. Every figure quoted from a source read directly was checked in that extracted text.

**Origin of an ambiguous form** (sections 9 and 10):

- A `SIG-xx` identifier: the form, or its error family, is in that source. The entry says which.
- `[language knowledge]`: our own knowledge of the language. No study is claimed.

The `SIG-xx` identifiers are local to this file. `EVD-0xx` numbers are assigned later in `src/cognitive/evidence.ts`.

## 3. Spelling Errors In French

### SIG-01. Types of errors, French university students

- **Source:** Mazur-Palandre (2018), SHS Web of Conferences 46, 10003. [PDF](https://halshs.archives-ouvertes.fr/halshs-01935270v1/file/MAZUR-PALANDRE%202018.pdf), [DOI](https://doi.org/10.1051/shsconf/20184610003)
- **People:** 43 French university students, with and without dyslexia. Students with other disorders were excluded. Each wrote one narrative and one expository text by hand.
- **Read:** directly: method, all results and the start of the discussion.
- **Study shows:** Students with dyslexia made more errors per text (22.72 on average, against 4.65). In both groups most errors were not about sound but about what French spelling adds to sound. Grammar marks came first (number, gender, verb endings), then confusions between homophones such as "a/à" or "ces/ses". Wrongly joined or split words, and errors that change how the word sounds, were fewer. Text type made no difference.
- **Limits:** One small group of students, handwriting, no phone or chat. Spread between individuals is large. Averages say nothing about one person.
- **Possible AI rule:** Read French by sound first, then choose the grammar from the context. Do not trust a silent ending to say who, how many, or whether the action is already done.
- **Confidence:** `moderate` for reading by sound, `low` for chat messages.

### SIG-02. Short words, French university students

- **Source:** Mazur-Palandre, Quignard, Witko and Bucci (2021), Brain Sciences. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8303547), [DOI](https://doi.org/10.3390/brainsci11070922)
- **People:** 21 students with dyslexia and 22 without. The task and the text count match SIG-01, so count the two entries as one group of people, not as two confirmations.
- **Read:** directly: part of the introduction, method, results, most of the discussion and the limits.
- **Study shows:** Both groups chose words of similar length, frequency and type. Students with dyslexia had more words with an error (92 per 1,000, against 29). Relative to their total number of errors, two word classes stood out: determiners and prepositions. They also used fewer punctuation marks. The authors suggest that short words are hard partly because many are homophones; they had not yet tested that point.
- **Limits:** Small group, handwriting. The count of errors includes missing words, but the parts read do not give their number.
- **Possible AI rule:** Do not lower the technical level of a reply because of spelling. Check the small words (`à`, `de`, `pour`, `par`, `ce`, `ses`) when they decide the direction or the target of an action.
- **Confidence:** `moderate` for "spelling does not show vocabulary level", `low` for the rest.

### SIG-03. Developmental language disorder, French children and teenagers

- **Source:** Broc, Bernicot, Olive, Favart, Reilly, Quémart and Uzé (2014), SHS Web of Conferences 8. [PDF](https://hal.archives-ouvertes.fr/hal-01950219/file/shsconf_cmlf14_01167.pdf), [DOI](https://doi.org/10.1051/shsconf/20140801167)
- **People:** 24 French speakers with a language disorder ("dysphasie") and 48 without, aged 7 to 18. Each wrote a personal story for someone who did not know it.
- **Read:** directly: introduction, method, results and most of the conclusion.
- **Study shows:** Grammar errors were nearly all silent: 94% did not change how the word sounds. Verb endings came first, then grammatical homophones. For errors inside the word itself, about half did change the sound. Aged 12 to 18, the language disorder group made about one grammar error every 5 words, against one every 11 words; the kinds of grammar errors were the same in both groups. Wrongly joined or split words were mostly seen at 7 to 11.
- **Limits:** No adults. Small groups, very short handwritten texts.
- **Possible AI rule:** Treat the ending of a French verb as weak evidence. "Supprimer", "supprimé" and "supprimez" can stand for each other.
- **Confidence:** `moderate` for weak verb endings, `low` for adults.

### SIG-04. French adults with no known learning disorder

- **Source:** Montuelle and Sellier (2010), speech therapy dissertation, Université Lille 2. [PDF](https://pepite-depot.univ-lille.fr/LIBRE/Mem_Ortho/2010/LIL2_SMOR_2010_014.pdf)
- **People:** 159 adults aged 16 to 30 or 45 to 60, schooled in France. People with a childhood learning disorder were excluded.
- **Read:** directly, in part: recruitment, criteria, and the result passages on grammar, homophones, syntax and accents. The rest was searched by keyword.
- **Study shows:** Errors are ordinary in this population. When writing dictated sentences, at least half made one or more errors on a verb ending and at least a quarter made one or more on a grammatical homophone. The 5% with the most errors reached 4 and 2 respectively.
- **Limits:** A student dissertation that sets norms for a clinical test. Mostly from one region. Handwriting from dictation or from a picture.
- **Possible AI rule:** Never infer a condition from spelling. The same reading method applies to everyone.
- **Confidence:** `moderate`, as a counter-example to guessing.

### SIG-05. French-speaking children with dyslexia, Quebec

- **Source:** Daigle, Ammar and Montésinos-Gelet (2013), research report to the FRQSC. [PDF](https://frq.gouv.qc.ca/pt_daigled_rapport-2013_competence-ortho-et-dysortho)
- **People:** 32 pupils with dyslexia and 48 comparison pupils of the same age or the same spelling level.
- **Read:** directly, in part: literature review on dyslexic spelling, description of the participants, and discussion of the error types. Most of this long report was only searched by keyword.
- **Study shows:** Most errors kept the sound of the word in every group. Errors that change the sound were more frequent in pupils with dyslexia (23.8%, against 10.2% and 9.4%). So were errors on whole words, especially joined or split words (7%, against 4.6% and 3.7%).
- **Limits:** Children from one special school, chosen for a mixed form of dyslexia. The report itself notes that studies disagree on this point, partly because they define error types differently.
- **Possible AI rule:** If reading by sound gives nothing, try a missing, added or swapped letter, then other word boundaries.
- **Confidence:** `low` for adults.

## 4. Errors, Revision And Text Organisation

### SIG-06. British university students with and without dyslexia

- **Source:** Sumner and Connelly, Journal of Learning Disabilities, accepted manuscript. [PDF](https://discovery.ucl.ac.uk/10088070/1/Sumner%20%26%20Connelly%20in%20press_writing%20and%20revisions%20JoLD.pdf)
- **People:** 32 students with dyslexia and 32 without. No other diagnosis was reported.
- **Read:** directly: abstract, participants, results, discussion and limits. The tables were not read.
- **Study shows:** Both groups wrote for as long and as much. Essays by students with dyslexia were rated lower for organisation and coherence, sentence structure, grammar and punctuation. Ratings for vocabulary and ideas were not reliably different. Of their spelling errors, 80% were left uncorrected. In the comparison group, too, most errors were not corrected.
- **Limits:** Handwritten essays, one university. The authors call the group high-functioning compared with adults with dyslexia in general.
- **Possible AI rule:** Do not assume that the person saw an error and left it on purpose. Do not ask them to proofread. Look for the request anywhere in the message, not only at the start.
- **Confidence:** `moderate` for unseen errors, `low` for the place of the request.

### SIG-07. Adults with ADHD, spoken descriptions

- **Source:** Engelhardt, Ferreira and Nigg (2011), Neuropsychology. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5189676), [DOI](https://doi.org/10.1037/a0022436)
- **People:** 75 adults aged 18 to 35, with and without ADHD.
- **Read:** directly, in part: abstract, participants, passages of the results and of the discussion.
- **Study shows:** Adults with ADHD used more words, repeated themselves more and made more silent pauses. In the parts read, sentence repairs are not reported as a group difference. They chose the order of their description like the others did.
- **Limits:** Speech in a laboratory task on coloured dots, not writing.
- **Possible AI rule:** In dictated or long messages, read a repeated passage as one request, not two.
- **Confidence:** `low`.

### SIG-08. College students with ADHD, written expression

- **Source:** Semrud-Clikeman and Harder (2011), Journal of Attention Disorders. [DOI](https://doi.org/10.1177/1087054709359169)
- **People:** 31 students with ADHD and 27 without, aged 19 to 28.
- **Read:** abstract only, through the Europe PMC record.
- **Study shows:** No reliable difference between the groups on the measure of written expression.
- **Limits:** Small group of students. A missing difference in a small study does not prove that there is none.
- **Possible AI rule:** Do not expect disorganised writing because someone mentions ADHD.
- **Confidence:** `low`.

### SIG-09. Adolescents with ADHD, written expression

- **Source:** Molitor, Langberg and Evans (2016), Research in Developmental Disabilities. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5134244), [DOI](https://doi.org/10.1016/j.ridd.2016.01.005)
- **People:** 326 middle-school students were recruited. No comparison group appears in the parts read.
- **Read:** directly, in part: abstract, participants, start of the results and of the discussion.
- **Study shows:** 22% or 17% had impaired written expression, depending on the definition. The authors cite 63% in an earlier clinic-based study. Tasks needing organisation and attention to detail were harder for most.
- **Limits:** Young adolescents, school tests in English.
- **Possible AI rule:** Same as SIG-08: ADHD does not predict how one message is written.
- **Confidence:** `low`.

### SIG-10. Autistic adults, written texts

- **Source:** Brown and Klein (2011), Journal of Autism and Developmental Disorders. [DOI](https://doi.org/10.1007/s10803-010-1168-7)
- **People:** 16 autistic adults and 16 comparison participants, aged 17 to 42.
- **Read:** abstract only, through the Europe PMC record.
- **Study shows:** Texts by autistic adults were rated lower in quality, and their stories were shorter. Results on a social reasoning task were linked to text quality.
- **Limits:** Very small groups. The abstract does not say what a reader misunderstood.
- **Possible AI rule:** If information needed for the action is missing, ask for that piece only. Do not treat a short message as a careless one.
- **Confidence:** `low`.

## 5. Not Finding The Word

### SIG-11. Adults with a developmental language disorder

- **Source:** Gibson, Botting, Barker, Jackson, Leitão and St Clair (2026), Autism & Developmental Language Impairments. [PDF](https://openaccess.city.ac.uk/id/eprint/37690/10/gibson-et-al-2026-who-are-adults-with-developmental-language-disorder-profiles-from-the-engage-with-developmental.pdf), [DOI](https://doi.org/10.1177/23969415261461413)
- **People:** 92 adults: 30 reporting a diagnosis and 62 with a possible language disorder. The table on language covers 88 of them.
- **Read:** directly, in part: abstract, measures, tables on language difficulties and other diagnoses, and limits.
- **Study shows:** 89.8% reported trouble finding words, and as many reported trouble expressing themselves. 76.1% reported trouble understanding language.
- **Limits:** Self-reports from volunteers recruited online. Most had no formal diagnosis. The study does not show what people write when the word is missing.
- **Possible AI rule:** Treat "le truc", "le machin", "the thing" or a description as a real reference. Match it to what was just discussed. If two things fit, name both and ask.
- **Confidence:** `low`. The placeholder words are `[language knowledge]`.

## 6. Dictated Text

### SIG-12. Errors in dictated medical notes

- **Source:** Zhou et al. (2018), JAMA Network Open. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6203313), [DOI](https://doi.org/10.1001/jamanetworkopen.2018.0530)
- **People:** 217 notes dictated by 144 physicians in the United States. Neurodivergence is not studied.
- **Read:** directly, in part: abstract, table of error types with examples, main results table, start of the discussion, and limits.
- **Study shows:** The speech software made 7.4 errors per 100 words. Missing words were the most frequent type (34.7%), then added words (27.0%). Some of the examples given look correct but change or reverse the meaning: "inadequate" became "adequate", and a 17-year-old patient became 70. Another example is a full stop added in the middle of a sentence. The authors warn that their categories may hide how often errors on negations and pronouns occur.
- **Limits:** One speech system, before 2018, medical vocabulary, long recordings. Current error rates may differ. No French.
- **Possible AI rule:** In dictated text, a correctly spelled word can still be wrong. Before an action that is hard to undo, check negations, prefixes such as `in-`, `un-` and `dis-`, and numbers.
- **Confidence:** `moderate` for the kinds of errors, `low` for the people in scope.

### SIG-13. Four pupils with severe dyslexia using speech-to-text

- **Source:** Svendsen, Gøttsche, Dolmer, Bäck, Svensson and Mossige (2026), Dyslexia. [DOI](https://doi.org/10.1002/dys.70024)
- **People:** Four pupils aged 10 to 12.
- **Read:** abstract only, most of it, through the Europe PMC record.
- **Study shows:** Spelling errors disappeared, but other errors came with the tool: words misheard and words or parts of sentences missing. The categories named are words that sound the same or nearly the same, wrong endings, and compound words. The pupils had an extra correction step to do.
- **Limits:** Four children, abstract only.
- **Possible AI rule:** Clean spelling does not mean a clean message. If one word does not fit, look for a word that sounds like it.
- **Confidence:** `low`.

## 7. Several Conditions Together

### SIG-14. Learning disorders and ADHD in German children

- **Source:** Visser, Kalmar, Linkersdörfer, Görgen, Rothe, Hasselhorn and Schulte-Körne (2020), Frontiers in Psychiatry. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7198840), [DOI](https://doi.org/10.3389/fpsyt.2020.00292)
- **People:** 3,014 children in grades 3 and 4.
- **Read:** directly: abstract, method, discussion and limits. Not every results table was read.
- **Definition used:** Learning disorder: a score at least 1.5 standard deviations below the mean on a reading, spelling or arithmetic test taken online at home. ADHD: a score at least 1 standard deviation above the mean on a parent questionnaire. Neither is a clinical diagnosis.
- **Study shows:** 28% of the children with a learning disorder also passed the ADHD threshold. It was 16% with an isolated reading disorder and 25% with an isolated arithmetic disorder.
- **Limits:** Children, families with more education than average, and a wide ADHD threshold.
- **Possible AI rule:** If a person mentions one condition, do not assume the others, and do not exclude them.
- **Confidence:** `low` for conversation with adults.

### SIG-15. Why the published rates differ

- **Source:** Moll, De Luca, Landerl, Banfi and Zoccolotti (2021), editorial, Frontiers in Human Neuroscience. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8696180/), [DOI](https://doi.org/10.3389/fnhum.2021.811101)
- **People:** None. An editorial that presents other studies.
- **Read:** directly, in full.
- **Definition used:** Several. That is the point of the source.
- **Study shows:** Reported rates of dyslexia and dyscalculia together range from 11% to 70%, depending on the thresholds, the tasks and the definitions. One study it presents found that adults with dyslexia, ADHD or both did not group according to their diagnosis.
- **Limits:** Second-hand figures.
- **Possible AI rule:** Never quote one rate without its definition. Adapt to the messages more than to the name of a condition.
- **Confidence:** `low`, because second-hand.

**In adults:** in SIG-11, 88 adults with a diagnosed or possible language disorder reported other diagnoses: ADHD 29.6%, dyslexia 23.9%, autism 15.9%, dyscalculia 6.8%, dyspraxia 5.7%. These are self-reports from volunteers, not population rates.

## 8. How Well AI Models Read Text With Errors

### SIG-16. Typing errors in 12 languages, including French

- **Source:** Zhao, Liu, Altinger, Schütze and Hedderich (2026), ACL. [PDF](https://aclanthology.org/2026.acl-long.729.pdf)
- **People:** None for the model tests. 18 open models from three families (Gemma, Qwen, OLMo).
- **Read:** directly, in part: abstract, introduction, method, main results, supplementary analyses, conclusion and limits. Values in the figures were not extracted.
- **Study shows:** Performance fell as the rate of simulated typing errors rose, most of all on reasoning and generation. Larger models resisted better but still lost performance. English, German and French were among the more stable languages.
- **Limits:** Simulated keyboard slips, not spelling by sound. Errors were put in the task text, not in the instructions. Closed commercial models were not tested.
- **Possible AI rule:** When a badly typed message contains a calculation or several conditions, restate the values and conditions used.
- **Confidence:** `low` to `moderate`: the errors are not those of our users.

### SIG-17. GPT models and corrupted text

- **Source:** Singh, Singh and Vatsal, arXiv 2407.08989, version 2 (2025). [arXiv](https://arxiv.org/abs/2407.08989)
- **People:** None for the model tests.
- **Read:** directly, in part: abstract, results tables, part of the discussion, conclusion and limits.
- **Study shows:** The numerical representation (embedding) that an OpenAI model gives to a text stayed close to the original despite many errors. A side effect was seen in correction: GPT-4 translated two foreign words that it had not been asked to translate.
- **Limits:** Closeness of representations is not proof that a request was understood. Mostly English. The authors describe corruptions that keep the meaning, not those that change it.
- **Possible AI rule:** Do not explain basic misspellings to a recent AI. Tell it to leave names, code and foreign words unchanged.
- **Confidence:** `low` to `moderate`.

### SIG-18. Translating dyslexic-style English into French

- **Source:** Price and Wu (2025), Findings of ACL. [PDF](https://aclanthology.org/2025.findings-acl.708.pdf)
- **People:** Synthetic errors, plus 170 real sentences from a public forum on dyslexia. Four services tested in August 2024: AWS, Azure, Google and GPT-3.5.
- **Read:** directly: nearly all of the article except the appendices.
- **Study shows:** Quality fell in a nearly straight line as errors rose. For most services, wrong words that are real words (homophones, "form" for "from") did more harm than wrong letters. GPT-3.5 was the least affected, but still made serious mistakes. The authors warn that a fluent wrong output is harder for the person to notice. The real sentences showed the same trend.
- **Limits:** Old models, translation only, English input. Forum authors were not confirmed as dyslexic.
- **Possible AI rule:** Watch for real words in the wrong place, more than for misspelled words. When such a word changes the action, say the chosen reading.
- **Confidence:** `moderate` for the ranking of difficulty, `low` for current models.

**Reading of the three studies together:** they do not contradict our small trial. Misspelling alone is often recovered. The risk that remains is a message that looks normal, or is easy to read, but has two meanings.

## 9. French Forms That Reverse Or Change A Meaning

Use: if the clue is present, read and act. If it is absent, apply the decision table of the guide. A question is worth it mostly when the two meanings lead to different actions and the action is hard to undo.

A dropped "ne" is not ambiguous when "pas" is present: "touche pas" is negative. The risk is with "plus", "personne" and "que", which also have a positive or neutral meaning.

No study found lists these forms. The two meanings and the clues are `[language knowledge]` in every row. The last column adds a source only when it documents the error family.

### 9.1 The meaning is reversed

| Form as written | Meaning 1 | Meaning 2 | Clue that decides | Origin |
| --- | --- | --- | --- | --- |
| "sa marche plu", "ça marche plus" | It no longer works | It works more, or better | "ne" or "n'"; a fault just described gives 1; "que", "encore" or a comparison gives 2 | `[language knowledge]` |
| "j'en veux plus" | I want no more of it | I want more of it | What came before: too many, or not enough. If nothing, ask | `[language knowledge]` |
| "je ne veux que tu touches…" | "pas" is missing: do not touch | Unfinished "ne… que" (only) | "que" plus a subject and a verb gives 1; "que" plus a thing gives "only" | `[language knowledge]` |
| "ne supprime que les logs" | Delete only the logs | Do not delete the logs | Correct French is 1. If the person said the logs matter, ask | `[language knowledge]` |
| "suprimé le fichier", "suprimer le fichier" | Please delete the file | I have deleted the file, or the file is already deleted | "j'ai" or "il a" gives 2; "peux-tu", "il faut" or "stp" gives 1; check the real state of the file | Verb endings: SIG-01, SIG-03 |
| "le fichier a suprimer" | The file to delete ("à supprimer") | The file has deleted something ("a supprimé") | An object after the verb gives 2; none gives 1 | "a/à": SIG-01 |
| "mai pas a jour" | Do not update ("mets pas à jour") | But not up to date ("mais pas à jour") | Start of a request gives 1; after a first statement gives 2 | `[language knowledge]` |
| "sans", "100", "cent" | Without | One hundred | A unit or a plural count gives "cent"; an action or a missing thing gives "sans" | `[language knowledge]` |
| "pas defaut", "par defaut" | By default | No fault, not by default | A setting or option gives 1 | `[language knowledge]` |
| "des active", "dé active", "désactive" | Turn off | Active ones, or turn on | Current state: one can only turn off what is on | Split words: SIG-01, SIG-05 |
| "sa marche toujour pas" / "sa marche pas toujour" | It still does not work | It does not always work | Word order; "depuis" gives 1; "parfois" or "des fois" gives 2 | `[language knowledge]` |
| "si jamai", "jamais" | If ever | Never | "si" just before gives 1 | `[language knowledge]` |
| "personne a accès" | Nobody has access ("ne" dropped) | A person has access | "une", "la" or "cette" before it gives 2; none gives 1 | `[language knowledge]` |
| "non suprime le" | No, delete it | Do not delete it | The question just asked. The comma is missing | Fewer punctuation marks: SIG-02 |
| "pas sur le serveur" | Not on the server | Not sure: the server… | "je suis" before it gives 2; a place asked about gives 1 | `[language knowledge]` |

### 9.2 The target, the actor or the direction changes

| Form as written | Meaning 1 | Meaning 2 | Clue that decides | Origin |
| --- | --- | --- | --- | --- |
| "remplace A pour B", "remplace A par B" | B takes the place of A | A takes the place of B | "par" gives 1. With "pour", look at which one already exists | Prepositions: SIG-02 |
| "copie de la base" | Copy from the database | Copy the database | A destination ("vers", "dans") helps; otherwise ask if it overwrites | Prepositions: SIG-02 |
| "ces fichiers", "ses fichiers" | These files | His or her files | A person named just before gives 2 | "ces/ses": SIG-01 |
| "le fichier", "les fichier" | One file | Several files | The article is stronger than the missing "s"; "tout" or a list also decides | Number marks: SIG-01 |
| "suprime tou" | Delete everything | Delete all the ones just listed | A list just before gives 2. Hard to undo: say the exact list | `[language knowledge]` |
| "il la suprimé", "il la suprime" | He has deleted it ("l'a supprimé") | He deletes it ("la supprime") | "hier" or "déjà" gives 1; "à chaque fois" gives 2 | Verb endings: SIG-01, SIG-03 |
| "peut suprimer ?" | Can I delete it? | Can you delete it? | Who has been acting so far. The subject is missing | `[language knowledge]` |
| "dis moi ou tu suprime" | Tell me where you delete | Tell me, or else you delete | "où" fits after "dis-moi", "sais" or "montre" | `[language knowledge]` |
| "A et cassé", "A est B" | A is broken ("est") | A and… ("et") | A verb elsewhere in the sentence gives 2 | `[language knowledge]` |
| "sa peu marché" | It can work ("peut marcher") | It worked little ("a peu marché") | A plan or proposal gives 1; an account of what happened gives 2 | Verb endings: SIG-01, SIG-03 |
| "suprime la tache" | Delete the task | Delete the attachment ("l'attache") | The kind of object under discussion | Joined and split words: SIG-01, SIG-05 |
| "de fichiers", "deux fichiers" | Some files | Two files | A number elsewhere, or the real count | `[language knowledge]` |
| "sa marche encore" | It still works | It works again | A repair just made gives 2 | `[language knowledge]` |
| "dix", "six"; "treize", "seize"; "soixante dix" | One number | The other, or "60 10" | The real value in a file, a date or a total. Repeat the number used | Numbers in dictation: SIG-12 (English) |

## 10. English Forms That Reverse Or Change A Meaning

Same reading rules as section 9. Meanings and clues are `[language knowledge]` in every row.

### 10.1 The meaning is reversed

| Form as written or dictated | Meaning 1 | Meaning 2 | Clue that decides | Origin |
| --- | --- | --- | --- | --- |
| "I can open it" (dictated) | I can | I can't | A problem report or "why" gives 2; a next step gives 1 | `[language knowledge]`; negations at risk: SIG-12 |
| "is", "should", "do" (dictated) | Positive | "isn't", "shouldn't", "don't" | "but", "still" or an error message gives 2 | `[language knowledge]`; negations at risk: SIG-12 |
| "do now delete it" | Do it now | Do not delete it | "do now" is unusual: suspect "not". Ask before deleting | `[language knowledge]` |
| "I wont it" | I want it | I won't | A thing after it gives 1; a verb after it gives 2 | `[language knowledge]` |
| "knot", "note", "no", "know" | The word itself | "not", "no", "now" | The word itself does not fit the sentence | "knot/not": SIG-18 |
| "adequate", "inadequate" | Good enough | Not good enough | The rest of the judgement. Same for "un-" and "dis-" | SIG-12 |
| "unable it", "enable it" | Turn it on | Cannot | An object after it gives 1; "to" gives 2 | `[language knowledge]` |
| "accept all", "except all" | Take all | Leave all out | "accept" starts a request; "except" follows a group | `[language knowledge]` |
| "turn it of", "turn it on" | Turn off | Turn on | Current state; "of" is closer to "off" | `[language knowledge]` |
| "with out", "with" | Without | With | A stray "out" gives 1 | `[language knowledge]` |
| "it quit working", "it quite works" | It stopped | It works fairly well | "working" gives 1; "works" gives 2 | `[language knowledge]` |
| "no delete it" | No, delete it | Do not delete it | The question just asked. The comma is missing | `[language knowledge]`; punctuation: SIG-06, SIG-12 |

### 10.2 The target, the order or the quantity changes

| Form as written or dictated | Meaning 1 | Meaning 2 | Clue that decides | Origin |
| --- | --- | --- | --- | --- |
| "form A to B" | From A to B | A form | "to" nearby gives 1 | "form/from": SIG-18 |
| "A then B", "A than B" | First A, next B | A rather than B | "rather", "more" or "better" gives 2 | `[language knowledge]` |
| "to files", "for files" | Towards files | Two files, four files | A plural with no destination gives a number | `[language knowledge]` |
| "one", "won" | The number, or a thing | Win | A thing or a count expected gives 1 | SIG-18 |
| "17", "70"; "fifteen", "fifty" | One number | The other | The real value. Repeat the number used | "17/70": SIG-12 |
| "which", "with", "witch" | Which one | Together with | A question gives 1 | `[language knowledge]` |
| "your", "you" | Belonging to you | The person | A thing after it gives 1 | SIG-18 |
| "or", "are", "our" | A choice | A verb, or belonging to us | A choice offered gives 1 | `[language knowledge]` |
| "delete the last" | The most recent | The final one in the list | How the list is sorted. Say which one | `[language knowledge]` |

### 10.3 Both languages

| Form | Meaning 1 | Meaning 2 | Clue that decides | Origin |
| --- | --- | --- | --- | --- |
| "le truc", "le machin", "the thing" | The last thing discussed | Another thing in view | The action asked must be possible on it | Word finding: SIG-11 |
| A sentence that restarts | The second version replaces the first | Two separate requests | They conflict: 1. They can both be done: 2 | `[language knowledge]` |
| "05/06", "le 5 6" | 5 June | 6 May | A number above 12; the language of the message; dates already used | `[language knowledge]` |
| A correct word that does not fit | The word as written | A word that sounds like it | Say the sentence aloud. More likely in dictated text | SIG-12, SIG-13, SIG-18 |

## 11. Common Ideas That These Sources Do Not Support

| Idea | What we found |
| --- | --- |
| "One can recognise dyslexia from the errors." | Adults with no known learning disorder make the same kinds of errors (SIG-04). In SIG-03 the kinds of grammar errors were the same in both groups. |
| "Someone who misspells uses simpler words." | Not in SIG-02: word choice was similar. Vocabulary ratings did not reliably differ in SIG-06. |
| "Letters swapped inside a word are the main problem." | In French students, most errors were silent grammar marks (SIG-01). |
| "Dictation solves the problem." | It replaces spelling errors with misheard or missing words (SIG-12, SIG-13). |
| "ADHD means a disorganised message." | Mixed. No reliable difference in one small student group (SIG-08); a minority impaired in adolescents (SIG-09). |
| "Misspelled words are what misleads an AI most." | For most services in SIG-18, real words in the wrong place did more harm. |
| "Half of dyslexic people have another condition." | No single rate can be quoted without its definition (SIG-14, SIG-15). |

## 12. What The Research Does Not Say

In this search, we found no study that answers these questions:

1. How often a message by a dyslexic, autistic or ADHD adult is misunderstood by a reader or by an AI, and because of which form.
2. How often "plus" without "ne" is ambiguous in real messages, and how readers resolve it.
3. A tested list of forms that reverse the meaning, in French or in English. Sections 9 and 10 are ours.
4. How adults with dyslexia write in a chat or on a phone. The adult writing studies read used handwriting.
5. Whether current AI models resolve French spelling by sound. SIG-16 uses keyboard slips, SIG-18 uses English input.
6. Whether an AI notices that a message has two meanings, or silently picks one, when the cause is a misspelling.
7. What adults write when the word does not come. SIG-11 reports the difficulty, not the message.
8. Dictation errors by adults with dyslexia, dyspraxia or a language disorder, in French or with current tools.
9. Text organisation in adults with ADHD, beyond one abstract on students.
10. Writing by dyspraxic or dyscalculic adults: no study was found in this search, which did not target them separately.
11. How several conditions together change the way a person writes. The rates in section 7 are about frequency, not writing.
12. Whether stating the chosen reading prevents mistakes.

## 13. Sources Not Read

- The suggested core.ac.uk document (442659121) refused access. Its content is unknown to us and it is not used.
- Stark (2012), on "ne" in French text messages, refused access. Only search result extracts were seen, so no result is quoted. It is the first source to read for the "plus" question.
- Brown and Klein (SIG-10), Semrud-Clikeman and Harder (SIG-08) and Svendsen et al. (SIG-13): abstract only.
- Kraft et al., on speech-to-text by children: the site certificate had expired. Not read.
- Olujić Tomazin et al. (2023), on writing by adults with dyslexia: downloaded, not read, not used.
- Sperduti and Moreo, a survey of misspellings in language processing (arXiv 2501.16836): only searched by keyword. Not used as evidence.
- Partial readings are listed in each entry.

## 14. Possible Rules For An AI

Every rule below is an inference. "General" means people whose neurodivergence was not reported.

| Possible rule | Sources | Confidence | Limit |
| --- | --- | --- | --- |
| Read French by sound first, then rebuild the grammar from the context. | SIG-01, SIG-03, SIG-05 | `moderate` | Handwriting; adults only in SIG-01 |
| Do not trust a verb ending to tell a request from a finished action. Check the real state. | SIG-01, SIG-03 | `moderate` for the error, `low` for the rule | No test with an AI |
| Look for a normal word in the wrong place, not only for misspelled words. | SIG-12, SIG-18 | `moderate` | Old models, English |
| In dictated text, suspect a missing word, a negation, a prefix or a number first. | SIG-12, SIG-13 | `moderate` (general), `low` (groups in scope) | One old speech system; four pupils |
| Check small words when they set the direction or the target. | SIG-02 | `low` | The study counts errors, not misunderstandings |
| When two meanings give opposite actions and no clue decides, ask one question that states both. | Sections 9 and 10 | `[hypothesis]` | Tried on invented messages only; see COM-01 and COM-02 in `evidence-communication.md` |
| Never use the number or type of errors to choose the technical level or the tone. | SIG-02, SIG-04, SIG-06 | `moderate` | Students and general population |
| Never name, guess or confirm a condition from a text. | SIG-03, SIG-04, SIG-15 | `moderate` | Also a safety rule of the project |
| Do not ask the person to proofread or to correct the message. | SIG-06, SIG-13 | `low` to `moderate` | Handwritten essays |
| Match a vague word to the last thing it can fit; if two fit, name both. | SIG-11 | `low` | Self-reported difficulty |
| Read a repeated passage as one request. | SIG-07 | `low` | Speech, laboratory task |
| If a sentence restarts, keep the later version when the two conflict. | None | `[hypothesis]` | No direct evidence found |
| Look for the request in the whole message. | SIG-06 | `low` | Essays rated by experts |
| Restate the values and conditions used for a calculation. | SIG-12, SIG-16 | `low` to `moderate` | Simulated errors |
| Leave names, code, quotations and foreign words unchanged. | SIG-17 | `low` | One example given by the authors |
| Do not assume or exclude a second condition. | SIG-14, SIG-15 | `low` | Children; second-hand rates |

## 15. Consequences For The Guides

- Do not fill the guides with spelling tables. The gap to test is ambiguity, not misspelling.
- First test messages: "sa marche plu", "j'en veux plus", "suprimé le fichier", "mai pas a jour", "remplace A pour B", "non suprime le", "do now delete it", "I wont it", and "I can open it" dictated for "I can't".
- For each one, test two versions: one with a clue in the context (the AI should act) and one without (the AI should ask one question that states both meanings).
- A row enters a guide only if the AI alone fails on it, as the design document requires.
- Label the rows of sections 9 and 10 `[hypothesis]` in the guides, unless a `SIG` source covers the exact form.
