# Evidence: Asking For Clarification And Replying

Date: 2026-12-26

Status: source review written before the `using-dyslex-ai` skill. No rule in this file has been tested in Dyslex.ai yet.

## 1. Question And Scope

What does published research allow us to tell an AI about how to ask for clarification, and how to reply, when the person is dyslexic, dyspraxic, dyscalculic, autistic, has ADHD or a developmental language disorder, or has several of these?

This file is about communication only. It makes no diagnosis and no medical claim, and it does not say that any reply style treats or improves a condition. Sources already used in `scientific-interaction-model.md` are not repeated.

This is a targeted search, not a systematic review. "We found no study" means "not found in this search".

## 2. How To Read This File

**Study result and AI rule are kept apart.** Each entry says what the study shows, then what we infer. The inference is ours, not the authors'.

**Confidence is about the AI rule, not about the quality of the study.**

- `moderate`: measured in a comparison, close to the situation of an AI asking or replying, but not tested on our rule.
- `low`: self-reports, a distant task, a second-hand result, or only the abstract was read.
- `high`: not used. No source tests one of our rules with the people concerned.

**What was read** is stated for every source, using these terms:

- *Read directly*: the extracted text was read.
- *Read through an extraction tool*: a tool read the article and returned a detailed report. Check figures from these sources against the article before publishing them.

The `COM-xx` identifiers are local to this file. `EVD-0xx` numbers are assigned later in `src/cognitive/evidence.ts`.

## 3. Asking For Clarification

### COM-01. Repair strategies in text chatbots

- **Source:** Ashktorab, Jain, Liao and Weisz (2019), CHI. [PDF](https://mohitjaindr.github.io/pdfs/c25-chi-2019.pdf), [DOI](https://doi.org/10.1145/3290605.3300484)
- **People:** 203 online workers, average age 34, mostly fluent in English, mostly male and college educated. Neurodivergence is not reported.
- **Read:** directly, full article except the reference list.
- **Study shows:** Participants compared pairs of scripted chats in which a bot had not understood. Offering possible meanings as options was preferred to each of the seven other strategies. Saying which words were not understood came next. Merely asking the person to repeat was not reliably better or worse than silently acting on the best guess. Yes/no confirmation was not reliably different from silently acting either. Participants gave less typing as a reason for liking options, and clutter and extra reading as reasons against. Some valued a way to say that none of the options fit. When a second attempt also failed, preferences moved towards handing over to a human.
- **Limits:** Preferences about short scripted chats, not real use. The authors warn that real options may be wrong. Only one-turn requests.
- **Possible AI rule:** Do not send only "please rephrase". Say what was understood, name the unclear part, and offer the likely meanings, with room for another answer.
- **Confidence:** `moderate` for people in general, `low` for the groups in scope.

### COM-02. Good and bad clarifying questions

- **Source:** Zou, Sun, Long, Aliannejadi and Kanoulas, "Asking Clarifying Questions: to Benefit or to Disturb Users in Web Search?", preprint submitted to Elsevier. [PDF](https://irlab.science.uva.nl/wp-content/papercite-data/pdf/zou2022asking.pdf)
- **People:** 89 online participants. Neurodivergence is not reported in the parts read.
- **Read:** directly, in part: abstract, introduction, related work, most of the method, passages of the results, and the conclusion with its limits. The full result tables were not read.
- **Study shows:** Low-quality questions gave lower satisfaction than showing no question. A good question asked afterwards recovered part of the loss. Showing only high-quality questions worked better than always showing questions. The study's good example names the possible meanings, including the right one. Its poor example assumes a wrong meaning.
- **Limits:** Web search, four tasks, questions written by experts, up to five answers per question. It compares question quality, not one question with several asked at once.
- **Possible AI rule:** Ask only when the answer changes the result. If the useful question is not clear, act on the most likely reading when that is safe, and say so.
- **Confidence:** `moderate` for "a poor question is worse than none", `low` for the groups in scope.

### COM-03. Repair by voice assistants, in English and Spanish

- **Source:** Galbraith (2024), Frontiers in Robotics and AI. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11586770/), [DOI](https://doi.org/10.3389/frobt.2024.1356847)
- **People:** 100 adults rated dialogues: 50 American English and 50 Castilian Spanish speakers. No diagnosis is reported.
- **Read:** through an extraction tool, whole article in two parts, from the Europe PMC open copy.
- **Study shows:** In both languages, the best accepted replies were a clarification request and an open statement of not having understood. Sending the person to an internet search was the least accepted overall.
- **Limits:** The author calls it a pilot study. One rating per dialogue, older Siri and Google Assistant, deliberately unintelligible input.
- **Possible AI rule:** Say plainly that something was not understood and ask about it. Do not hand the work back to the person.
- **Confidence:** `moderate` for people in general, `low` for the groups in scope.

### COM-04. Open questions and prompts with autistic and non-autistic adults

- **Source:** Norris, Crane and Maras (2020), Autism. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7376628/)
- **People:** 30 autistic and 30 non-autistic adults, matched on age and verbal IQ.
- **Read:** through an extraction tool, first 100,000 of about 185,000 characters, including method, results and stated limits.
- **Study shows:** People recalled personal events in mock police, health and job interviews. A visible card listing the parts of a good answer gave more specific answers than an open question, in both groups. Prompting with a more general related question first did not beat the open question overall: it helped for job questions and reduced specificity for health questions. Receiving the questions in advance had no measured effect, although most people liked it. Open questions were the ones most often described as difficult.
- **Limits:** Spoken recall of past events, not a request to an AI. The three question types were always given in the same order. A minority found the card hard to use or felt pressed to fill in every part.
- **Possible AI rule:** When an open question is unavoidable, show which pieces of information are needed. Do not assume that a more guided question is always better.
- **Confidence:** `low` to `moderate`: a real comparison, but a distant task.

### COM-05. Rewording job interview questions

- **Source:** Maras, Norris, Nicholson, Heasman, Remington and Crane (2021), Autism. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8108109/), [DOI](https://doi.org/10.1177/1362361320981319)
- **People:** 25 autistic and 25 non-autistic adults, then 21 per group in the second phase.
- **Read:** through an extraction tool, whole article in two parts, from the Europe PMC open copy.
- **Study shows:** Questions were made explicit, split into parts asked one after another, and given in writing. Answers were rated better in both groups (3.97 against 3.65 out of 5), with a larger gain for autistic candidates. Questions were also judged clearer (4.40 against 3.69). The written copy was mostly seen as helpful, though some people found it distracting.
- **Limits:** All changes were introduced together, so none can be credited alone. No group repeated the original questions, so practice may play a part. Mock interviews. A non-significant group difference in the second phase does not prove that the gap closed.
- **Possible AI rule:** Say exactly what information is wanted. Ask one part at a time and do not hide several questions in one sentence.
- **Confidence:** `moderate` for explicit, separated questions with autistic and non-autistic adults; `low` elsewhere.

## 4. Replying And Offering Choices

### COM-06. LaMPost, an AI email tool for adults with dyslexia

- **Source:** Goodman et al. (2022), ASSETS. [arXiv](https://arxiv.org/abs/2207.02308)
- **People:** 19 adults in the evaluation. Fourteen reported a formal dyslexia diagnosis, four had identified it themselves, one did not say.
- **Read:** directly, in part: evaluation method, all findings, and the discussion up to section 5.4. The introduction, the preparatory study and the prototype description were not read.
- **Study shows:** The tool could show up to about 15 rewrites. Twelve participants objected to the number of choices, while others needed several to find a correct one. Individuals suggested three to four, four to five, or five to six. A single result was also criticised, by fewer people. Participants reported invented details, near-identical options and lost details. Some wanted to know why a change was suggested, and one could not hear the difference in tone between versions. Six valued giving instructions in their own words, while others struggled to word or spell them and asked for ready-made ones. Control over the final text mattered.
- **Limits:** One email tool, one 75-minute session, a 2022 model, no comparison group without dyslexia. The number of choices was never varied, so no best number was measured.
- **Possible AI rule:** Offer a few clearly different choices, say how they differ, and let the person answer in their own words. Never add or drop facts when rewriting.
- **Confidence:** `moderate` for "around 15 is too many" and for keeping control; `low` for any exact number.

### COM-07. Neurodivergent communities talking about AI

- **Source:** Carik, Ping, Ding and Rho (2025), GROUP. [arXiv](https://arxiv.org/abs/2410.06336)
- **People:** Reddit communities about autism, ADHD, social anxiety and dyslexia. The authors coded 1,653 posts, comments and replies.
- **Read:** directly, full article except the reference list and appendices.
- **Study shows:** People described using AI to split tasks, order scattered thoughts, summarise long documents and adjust tone. Complaints included the difficulty of writing a good prompt, answers that did not match their way of thinking, loss of their own voice, and, in dyslexia communities, having to read everything. False information was a frequent concern. One autistic poster said that being asked many questions made their mind go blank, and rewrote a prompt that kept asking them.
- **Limits:** Anonymous, self-declared, one platform, paraphrased posts. It shows what was said, not how common it is or what works.
- **Possible AI rule:** Do not make the person perfect their prompt. Accept disordered input, organise it, and avoid long series of questions.
- **Confidence:** `low`.

### COM-08. Autistic users and ChatGPT

- **Source:** Ma et al. (2026), Interactive Health Conference poster. [arXiv](https://arxiv.org/abs/2601.17946)
- **People:** 3,984 posts by people describing themselves as autistic, on Reddit, X and Tumblr.
- **Read:** directly, full article except the references and appendix.
- **Study shows:** People valued being able to drop raw thoughts and get structure back, and not having to manage the AI's feelings. They also reported an AI that agrees too easily, and rewriting that erased their own voice until they felt dependent on it.
- **Limits:** Preliminary work. Identity cannot be checked, posts were filtered with an AI, and people who do not post are missing.
- **Possible AI rule:** Structure the content, but keep the person's voice unless they ask for another tone. Do not agree just to please.
- **Confidence:** `low`.

### COM-09. Adults with ADHD and AI task support

- **Source:** Chen, Meng and Nie (2026), accepted at CSCW. [arXiv](https://arxiv.org/abs/2603.17258)
- **People:** 22 adults interviewed, then 20 other adults who reacted to 13 design ideas. Some were diagnosed, some self-identified.
- **Read:** through an extraction tool, first 100,000 of about 182,000 characters. The authors' limits section was not reached.
- **Study shows:** Participants wanted tasks split into small steps without being overwhelmed, suggestions they could change rather than orders, and a tone that does not judge or watch them. Rigid structure, clutter and heavy set-up were disliked, but too much flexibility was also a problem for some.
- **Limits:** Reactions to ideas, not to a working tool. The part read says nothing about reply length.
- **Possible AI rule:** Recommend one next step and leave the person free to change it. Do not comment on lateness or missed steps.
- **Confidence:** `low`.

### COM-10. How 204 adults prefer information to be laid out

- **Source:** Otermans et al. (2025), Educational Media International. [Repository PDF](https://bura.brunel.ac.uk/bitstream/2438/32230/4/FullText.pdf), [DOI](https://doi.org/10.1080/09523987.2025.2544118)
- **People:** 204 UK residents aged 16 to 60 reporting a diagnosis: 76 with ADHD, 68 autistic, and 60 with dyslexia, dyscalculia, dyspraxia or a mix, analysed as one group.
- **Read:** directly, in part: abstract, method, results, part of the discussion, and the conclusion.
- **Study shows:** Bulleted instructions were ranked first by 69.7% of the ADHD group, 83.8% of the autistic group and 85% of the third group. Most layout preferences were shared by the groups; background colour was not.
- **Limits:** Preference only: no measure of understanding or of tasks completed. The bulleted version also showed one instruction per page, so bullets and "one at a time" cannot be separated. People with several conditions were not analysed as such. No comparison group.
- **Possible AI rule:** Put instructions in a list, one action per item, not in a paragraph.
- **Confidence:** `moderate` as a preference, `low` as a claim about understanding.

### COM-11. How 245 autistic adults prefer to be contacted

- **Source:** Howard and Sedgewick, authors' slides of December 2020 for their survey. [Slides](https://bristol.ac.uk/media-library/sites/education/documents/bce-bristol-conversations/presentation_9dec20_communication_preferences_autistic_adults.pdf). The later article, [DOI](https://doi.org/10.1177/13623613211014995), was not read.
- **People:** 245 autistic adults, 205 with a formal diagnosis.
- **Read:** directly, all the slides.
- **Study shows:** Email ranked first for services, customer support and research. Phone calls were widely disliked. Reasons given for writing were time to think, structure, and a record to go back to. The preference for writing weakened with people they knew well.
- **Limits:** Choice of channel, not wording. Online survey, probably favouring people at ease online.
- **Possible AI rule:** Keep decisions and next steps in the text so that the person can come back to them. Never push for a quick answer.
- **Confidence:** `low` for this rule.

## 5. Words, Attention And Language

### COM-12. Simpler words on request, for people with dyslexia

- **Source:** Rello et al. (2013), "DysWebxia 2.0!", W4A challenge paper. [PDF](https://www.changedyslexia.org/publications/pdfs/2013-W4A-DysWebxia%20More%20Accessible%20Text.pdf)
- **People:** The paper reports an earlier study by the same team with 47 people with dyslexia.
- **Read:** directly, the whole two-page paper. The original study was not read.
- **Study shows:** According to this summary, text was felt to be more readable and understandable when simpler synonyms could be requested. The authors also state that no single profile fits all people with dyslexia.
- **Limits:** Second-hand, perceived benefit only, and written by the makers of the tool.
- **Possible AI rule:** Keep the exact technical word and add a short explanation when it helps, instead of silently replacing it.
- **Confidence:** `low`.

### COM-13. Prioritising information, adults with ADHD symptoms

- **Source:** Atkinson et al. (2025), Journal of Attention Disorders. [Repository PDF](https://eprints.whiterose.ac.uk/id/eprint/225687/1/atkinson-et-al-2025-the-ability-to-direct-attention-in-working-memory-is-not-impaired-in-adults-with-symptoms-of-adhd.pdf), [DOI](https://doi.org/10.1177/10870547251330039)
- **People:** Two online experiments. The first kept 65 adults, 36 of them with ADHD symptoms, not all formally diagnosed.
- **Read:** directly, in part: introduction, method of experiment 1, group comparisons, part of the general discussion and the limits.
- **Study shows:** When told which item mattered most, adults with ADHD symptoms remembered it better, as much as the others did. The other items were remembered less well. The group comparisons read showed no overall group difference on this task.
- **Limits:** Coloured shapes held for a few seconds, not sentences or instructions.
- **Possible AI rule:** Mark the one thing that matters most. Do not mark everything, and do not rely on memory for the rest: keep it written.
- **Confidence:** `low`, because the task is far from reading a reply.

### COM-14. Developmental language disorder in adults

- **Source:** Morken, Jones and Helland (2026), Journal of Speech, Language, and Hearing Research. [DOI](https://doi.org/10.1044/2026_JSLHR-25-00722)
- **People:** Scoping review of 53 studies published since 1990.
- **Read:** abstract only, through the Europe PMC record.
- **Study shows:** Language difficulties persist into adulthood, but the studies are few and too different from each other for firm, specific conclusions.
- **Limits:** The abstract gives no communication advice.
- **Possible AI rule:** None directly. Any rule specific to this group must be labelled a hypothesis.
- **Confidence:** `low`.

## 6. Common Ideas That These Sources Do Not Support

| Idea | What we found |
| --- | --- |
| "Asking more questions is always safer." | Poor questions gave lower satisfaction than no question (COM-02). Safety still justifies a question before an action that is hard to undo; that is a design choice, not a finding. |
| "Research shows four choices is the right maximum." | No source tested it. Participants in COM-06 named three to six, after seeing about 15. |
| "Closed or guided questions always work better for autistic people." | One type of guidance helped, another did not overall (COM-04). |
| "Autistic adults need a separate way of being asked." | Explicit questions and visible prompts helped both groups (COM-04, COM-05). |
| "Each condition needs its own reply format." | Most layout preferences were shared (COM-10). No source compares reply formats by condition. |
| "Shorter is always better." | No source tested reply length. Lost details were a complaint in COM-06. |
| "Bullets improve understanding." | They were preferred (COM-10). Understanding was not measured. |
| "Adults with ADHD cannot tell what matters most." | Not supported in a short memory task (COM-13). |

## 7. What The Research Does Not Say

In this search, we found no study that answers these questions:

1. Which clarification style works best for people with dyslexia, dyspraxia, dyscalculia, a language disorder or ADHD when they use a current AI assistant.
2. What to do for a person with several of these conditions. COM-10 set the question aside.
3. The best number of questions per message, or of choices per question.
4. Whether the recommended choice should come first, and whether that pushes people to accept it.
5. Whether stating the chosen reading before acting prevents mistakes, or only adds text.
6. How long a reply should be, or when shortening starts to harm.
7. Whether adults follow written instructions better one step at a time. The studies on following instructions found by our search were mostly about children, or about action and memory, and were not read.
8. How to present numbers, dates and units in a chat for adults with dyscalculia. We found design guidance, not a user study of this.
9. Anything specific to dyspraxia in a text conversation. It appears only inside a mixed group in COM-10.
10. Whether results in English or Spanish hold in French. No source here studied French.
11. Whether an AI should adapt after a person mentions a condition, and how they feel about it.
12. Whether any of this improves real outcomes, beyond preference and satisfaction.

## 8. Sources Not Read

- The publisher page for COM-14 refused access, so only the abstract was used.
- The PubMed Central page for COM-03 showed a browser check. The open Europe PMC copy was used instead.
- Rello et al. (2013), on frequent and short words, was behind an access check and was not read. It is not used as evidence.
- The original study behind COM-12 and the published article behind COM-11 were not read.
- The partial readings are listed in each entry: COM-02, COM-04, COM-06, COM-09, COM-10 and COM-13.

## 9. Possible Rules For An AI

Every rule below is an inference. "General" means people whose neurodivergence was not reported.

| Possible rule | Sources | Confidence | Limit |
| --- | --- | --- | --- |
| Never send only "please rephrase". Say what was understood and ask about the missing part. | COM-01, COM-03 | `moderate` (general) | Preferences on scripted dialogues |
| Offer the likely meanings as choices. | COM-01, COM-02 | `moderate` (general) | Fails if the right meaning is missing |
| Always leave room for another answer in the person's own words. | COM-01, COM-06 | `low` to `moderate` | Comments from participants, not a measured effect |
| Ask only when the answer changes the result. | COM-02 | `moderate` (general) | Web search; "changes the result" is our wording |
| Ask one explicit thing at a time, with no hidden sub-question. | COM-05, COM-07 | `moderate` (autistic and non-autistic adults), `low` (others) | Several changes tested together |
| If the question must stay open, list the information needed. | COM-04 | `low` to `moderate` | Spoken recall of past events |
| Keep choices few and clearly different, and say how they differ. Two to four is a starting setting. | COM-06, COM-01 | `moderate` for few, `low` for the number | Number never tested |
| Put instructions in a list, one action per item. | COM-10, COM-05 | `moderate` as a preference | No measure of understanding |
| Show the most important point clearly, and keep the rest written. | COM-13, COM-11 | `low` | Distant task; channel survey |
| Split a large task into small steps and suggest the next one, without imposing it. | COM-09, COM-07 | `low` | Interviews and online posts |
| Accept disordered or misspelled input and organise it. | COM-06, COM-07, COM-08 | `low` | Reported use, no comparison |
| Never add or remove facts when rewriting or shortening. | COM-06, COM-07 | `moderate` | Reported failures of a 2022 tool; also a basic accuracy rule |
| Keep the person's voice unless they ask for another tone. | COM-06, COM-07, COM-08 | `low` to `moderate` | Self-reports, but they agree across sources |
| Do not agree just to please. | COM-08 | `low` | Online posts |
| Keep the exact technical word and explain it if needed. | COM-12 | `low` | Second-hand result |
| Use the same base for everyone, then adjust to the person's messages. | COM-04, COM-05, COM-10, COM-12 | `low` to `moderate` | No test of adjusting during a conversation |
| Rules specific to dyspraxia, dyscalculia, language disorder or combined conditions. | None | `[hypothesis]` | No direct evidence found |

## 10. Consequences For The Guides

- "One question at most", "two to four choices" and "advice first" are reasonable starting settings. Label the exact numbers and the order `[hypothesis]`.
- Add an explicit way out to every set of choices. The design document does not mention it yet.
- The table of starting points by declared condition has little direct support. Label its rows `[hypothesis]` unless a source above covers the exact group and the exact rule.
