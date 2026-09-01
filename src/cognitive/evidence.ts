export type EvidenceConfidence = "low" | "moderate" | "high";

export type EvidenceKind =
  | "clinical-reference"
  | "consensus"
  | "empirical-study"
  | "meta-analysis"
  | "review"
  | "systematic-review";

export interface EvidenceSource {
  id: `EVD-${string}`;
  title: string;
  authors: string;
  year: number;
  kind: EvidenceKind;
  journal?: string | undefined;
  doi?: string | undefined;
  pmid?: string | undefined;
  usefulConclusion: string;
  limits: string;
  confidence: EvidenceConfidence;
  links: string[];
}

export const EVIDENCE_SOURCES: EvidenceSource[] = [
  {
    id: "EVD-001",
    title: "Developmental Dyslexia",
    authors: "Peterson and Pennington",
    year: 2015,
    kind: "review",
    journal: "Annual Review of Clinical Psychology",
    doi: "10.1146/annurev-clinpsy-032814-112842",
    usefulConclusion: "Dyslexia is multifactorial; phonological processing, oral language, and processing speed are relevant.",
    limits: "Review, not AI-specific.",
    confidence: "high",
    links: ["https://www.annualreviews.org/content/journals/10.1146/annurev-clinpsy-032814-112842", "https://doi.org/10.1146/annurev-clinpsy-032814-112842"]
  },
  {
    id: "EVD-002",
    title: "Rapid Naming, Phonological Awareness, and Reading: A Meta-Analysis of the Correlation Evidence",
    authors: "Swanson, Trainin, Necoechea, and Hammill",
    year: 2003,
    kind: "meta-analysis",
    journal: "Review of Educational Research",
    doi: "10.3102/00346543073004407",
    usefulConclusion: "Phonological awareness and rapid naming relate to reading, but not as exclusive explanations.",
    limits: "Correlational evidence.",
    confidence: "moderate",
    links: ["https://journals.sagepub.com/doi/10.3102/00346543073004407", "https://doi.org/10.3102/00346543073004407"]
  },
  {
    id: "EVD-003",
    title: "A systematic review and meta-analysis of the effect of orthographic depth on dyslexia",
    authors: "Berlingeri et al.",
    year: 2021,
    kind: "systematic-review",
    journal: "Neuroscience & Biobehavioral Reviews",
    doi: "10.1016/j.neubiorev.2021.04.028",
    pmid: "33982221",
    usefulConclusion: "Orthographic depth and age affect dyslexia profiles; fluency remains important.",
    limits: "Mostly reading tasks, not agent interaction.",
    confidence: "moderate",
    links: ["https://pubmed.ncbi.nlm.nih.gov/33982221/", "https://doi.org/10.1016/j.neubiorev.2021.04.028"]
  },
  {
    id: "EVD-004",
    title: "A meta-analysis of orthographic knowledge in individuals with dyslexia",
    authors: "Georgiou et al.",
    year: 2021,
    kind: "meta-analysis",
    journal: "Annals of Dyslexia",
    doi: "10.1007/s11881-021-00220-6",
    pmid: "33712993",
    usefulConclusion: "Orthographic knowledge deficits are relevant in dyslexia.",
    limits: "Heterogeneity by task level.",
    confidence: "high",
    links: ["https://pubmed.ncbi.nlm.nih.gov/33712993/", "https://doi.org/10.1007/s11881-021-00220-6"]
  },
  {
    id: "EVD-005",
    title: "The Diagnosis and Treatment of Reading and/or Spelling Disorders in Children and Adolescents",
    authors: "Galuschka and Schulte-Korne",
    year: 2016,
    kind: "review",
    journal: "Deutsches Arzteblatt International",
    doi: "10.3238/arztebl.2016.0279",
    pmid: "27159142",
    usefulConclusion: "Reading and spelling disorders require careful diagnosis and may co-occur with other conditions.",
    limits: "Clinical focus; not AI-specific.",
    confidence: "high",
    links: ["https://pubmed.ncbi.nlm.nih.gov/27159142/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4985523/", "https://doi.org/10.3238/arztebl.2016.0279"]
  },
  {
    id: "EVD-006",
    title: "Effectiveness of spelling interventions for learners with dyslexia or spelling difficulties",
    authors: "Galuschka et al.",
    year: 2020,
    kind: "systematic-review",
    journal: "Educational Psychologist",
    usefulConclusion: "Phonics, morphological, and orthographic spelling interventions show positive effects.",
    limits: "Treatment evidence, not plugin evidence.",
    confidence: "moderate",
    links: ["https://apps.asha.org/EvidenceMaps/Articles/ArticleSummary/441c03c4-321e-43d6-9bb7-c0e2b6bbfd10"]
  },
  {
    id: "EVD-007",
    title: "Written Language Disorders",
    authors: "American Speech-Language-Hearing Association",
    year: 2026,
    kind: "clinical-reference",
    usefulConclusion: "Written-language disorders can affect decoding, comprehension, spelling, and expression.",
    limits: "Practice portal; pediatric scope.",
    confidence: "high",
    links: ["https://www.asha.org/practice-portal/clinical-topics/written-language-disorders"]
  },
  {
    id: "EVD-008",
    title: "Developmental dysgraphia: An overview and framework for research",
    authors: "McCloskey and Rapp",
    year: 2017,
    kind: "review",
    journal: "Cognitive Neuropsychology",
    doi: "10.1080/02643294.2017.1369016",
    pmid: "28906176",
    usefulConclusion: "Developmental dysgraphia is heterogeneous across spelling and handwriting mechanisms.",
    limits: "Research field still limited.",
    confidence: "moderate",
    links: ["https://pubmed.ncbi.nlm.nih.gov/28906176/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6238209/", "https://doi.org/10.1080/02643294.2017.1369016"]
  },
  {
    id: "EVD-009",
    title: "Understanding dysgraphia",
    authors: "Chung et al.",
    year: 2020,
    kind: "review",
    journal: "Translational Pediatrics",
    doi: "10.21037/tp.2019.11.01",
    pmid: "32206583",
    usefulConclusion: "Dysgraphia definitions vary and may include handwriting, spacing, spelling, grammar, and composition.",
    limits: "Broad clinical review.",
    confidence: "moderate",
    links: ["https://pubmed.ncbi.nlm.nih.gov/32206583/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7082241/", "https://doi.org/10.21037/tp.2019.11.01"]
  },
  {
    id: "EVD-010",
    title: "Phase 2 of CATALISE: a multinational and multidisciplinary Delphi consensus study of problems with language development",
    authors: "Bishop et al.",
    year: 2017,
    kind: "consensus",
    journal: "Journal of Child Psychology and Psychiatry",
    doi: "10.1111/jcpp.12721",
    pmid: "28369935",
    usefulConclusion: "DLD terminology emphasizes functional impairment and heterogeneity.",
    limits: "Pediatric clinical terminology.",
    confidence: "high",
    links: ["https://pubmed.ncbi.nlm.nih.gov/28369935/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5638113/", "https://doi.org/10.1111/jcpp.12721"]
  },
  {
    id: "EVD-011",
    title: "Spoken Language Disorders",
    authors: "American Speech-Language-Hearing Association",
    year: 2026,
    kind: "clinical-reference",
    usefulConclusion: "Language disorders can involve phonology, morphology, syntax, semantics, pragmatics, literacy, and executive-function variability.",
    limits: "Practice portal; pediatric scope.",
    confidence: "high",
    links: ["https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/"]
  },
  {
    id: "EVD-012",
    title: "Verbal working memory in children with developmental language disorder",
    authors: "Niu et al.",
    year: 2024,
    kind: "systematic-review",
    journal: "Frontiers in Neuroscience",
    doi: "10.3389/fnins.2024.1390987",
    pmid: "39188807",
    usefulConclusion: "Verbal working-memory deficits are robust in DLD samples.",
    limits: "Child studies; not every DLD user has this profile.",
    confidence: "high",
    links: ["https://pubmed.ncbi.nlm.nih.gov/39188807/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11345193/", "https://doi.org/10.3389/fnins.2024.1390987"]
  },
  {
    id: "EVD-013",
    title: "Auditory lexical decisions in developmental language disorder",
    authors: "Jones and Brandt",
    year: 2018,
    kind: "meta-analysis",
    journal: "Journal of Speech, Language, and Hearing Research",
    doi: "10.1044/2018_JSLHR-L-17-0447",
    pmid: "29984371",
    usefulConclusion: "Lexical processing can be impaired in DLD.",
    limits: "Auditory lexical decision focus.",
    confidence: "moderate",
    links: ["https://pubmed.ncbi.nlm.nih.gov/29984371/", "https://doi.org/10.1044/2018_JSLHR-L-17-0447"]
  },
  {
    id: "EVD-014",
    title: "International clinical practice recommendations on developmental coordination disorder",
    authors: "Blank et al.",
    year: 2019,
    kind: "clinical-reference",
    journal: "Developmental Medicine & Child Neurology",
    doi: "10.1111/dmcn.14132",
    pmid: "30671947",
    usefulConclusion: "DCD affects motor participation; handwriting and technology accommodations require careful task-oriented consideration.",
    limits: "Clinical recommendations; not AI-specific.",
    confidence: "high",
    links: ["https://pubmed.ncbi.nlm.nih.gov/30671947/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6850610/", "https://doi.org/10.1111/dmcn.14132"]
  },
  {
    id: "EVD-015",
    title: "Motor performance in developmental coordination disorder: a systematic review and meta-analysis",
    authors: "Subara-Zukic et al.",
    year: 2022,
    kind: "systematic-review",
    journal: "Neuroscience & Biobehavioral Reviews",
    doi: "10.1016/j.neubiorev.2022.104456",
    pmid: "35153960",
    usefulConclusion: "DCD involves visual-motor mapping, cognitive-motor integration, motor learning, and movement variability.",
    limits: "Heterogeneous tasks.",
    confidence: "high",
    links: ["https://pubmed.ncbi.nlm.nih.gov/35153960/", "https://doi.org/10.1016/j.neubiorev.2022.104456"]
  },
  {
    id: "EVD-016",
    title: "Executive functions in children with developmental coordination disorder: a systematic review",
    authors: "Lachambre et al.",
    year: 2021,
    kind: "systematic-review",
    journal: "PLoS ONE",
    doi: "10.1371/journal.pone.0252043",
    pmid: "34086687",
    usefulConclusion: "DCD samples show weaknesses in inhibition, working memory, planning, and executive functioning; comorbidity matters.",
    limits: "Heterogeneous and comorbidity-sensitive.",
    confidence: "moderate",
    links: ["https://pubmed.ncbi.nlm.nih.gov/34086687/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8177544/", "https://doi.org/10.1371/journal.pone.0252043"]
  },
  {
    id: "EVD-017",
    title: "Typing Skills in Developmental Disorders",
    authors: "Barnett and Stuart",
    year: 2024,
    kind: "review",
    journal: "Current Developmental Disorders Reports",
    doi: "10.1007/s40474-024-00298-8",
    usefulConclusion: "Typing combines language, perceptual, motor, and attentional components.",
    limits: "Selected literature review.",
    confidence: "moderate",
    links: ["https://link.springer.com/article/10.1007/s40474-024-00298-8", "https://doi.org/10.1007/s40474-024-00298-8"]
  },
  {
    id: "EVD-018",
    title: "Is keyboarding an effective accommodation for students with handwriting difficulties related to developmental coordination disorder?",
    authors: "Khoury-Shaheen and Weintraub",
    year: 2026,
    kind: "empirical-study",
    journal: "Reading and Writing",
    doi: "10.1007/s11145-025-10694-0",
    usefulConclusion: "Keyboarding is not automatically an effective accommodation for slow handwriting in DCD.",
    limits: "Small sample; school-age students.",
    confidence: "low",
    links: ["https://link.springer.com/article/10.1007/s11145-025-10694-0", "https://doi.org/10.1007/s11145-025-10694-0"]
  },
  {
    id: "EVD-019",
    title: "Developmental dyscalculia",
    authors: "Kucian and von Aster",
    year: 2015,
    kind: "review",
    journal: "European Journal of Pediatrics",
    doi: "10.1007/s00431-014-2455-7",
    pmid: "25529864",
    usefulConclusion: "Dyscalculia affects number processing and calculation.",
    limits: "Review; heterogeneous mechanisms.",
    confidence: "moderate",
    links: ["https://pubmed.ncbi.nlm.nih.gov/25529864/", "https://doi.org/10.1007/s00431-014-2455-7"]
  },
  {
    id: "EVD-020",
    title: "Cognitive correlates of developmental dyscalculia",
    authors: "Mishra and Khan",
    year: 2023,
    kind: "systematic-review",
    journal: "Child Neuropsychology",
    doi: "10.1080/09297049.2022.2147914",
    pmid: "36440471",
    usefulConclusion: "Visuospatial working memory and symbolic number processing are strong predictors in dyscalculia research.",
    limits: "Child studies; causal interpretation limited.",
    confidence: "moderate",
    links: ["https://pubmed.ncbi.nlm.nih.gov/36440471/", "https://doi.org/10.1080/09297049.2022.2147914"]
  },
  {
    id: "EVD-021",
    title: "Working memory in children's math learning and its disruption in dyscalculia",
    authors: "Menon",
    year: 2016,
    kind: "review",
    journal: "Current Opinion in Behavioral Sciences",
    doi: "10.1016/j.cobeha.2016.05.014",
    usefulConclusion: "Working memory influences math learning and dyscalculia-related problem solving.",
    limits: "Review, not interface-specific.",
    confidence: "moderate",
    links: ["https://doi.org/10.1016/j.cobeha.2016.05.014"]
  },
  {
    id: "EVD-022",
    title: "Cognitive Architecture and Instructional Design: 20 Years Later",
    authors: "Sweller, van Merrienboer, and Paas",
    year: 2019,
    kind: "review",
    journal: "Educational Psychology Review",
    doi: "10.1007/s10648-019-09465-5",
    usefulConclusion: "Working memory is capacity- and duration-limited for novel information; design can reduce unnecessary load.",
    limits: "Instructional-design theory, not DYS-specific.",
    confidence: "high",
    links: ["https://link.springer.com/article/10.1007/s10648-019-09465-5", "https://doi.org/10.1007/s10648-019-09465-5"]
  },
  {
    id: "EVD-023",
    title: "Integrating cognitive load theory and concepts of human-computer interaction",
    authors: "Hollender et al.",
    year: 2010,
    kind: "review",
    journal: "Computers in Human Behavior",
    doi: "10.1016/j.chb.2010.05.031",
    usefulConclusion: "Software usage can add extraneous load, and cognitive load theory can inform HCI.",
    limits: "Review; not agent-specific.",
    confidence: "moderate",
    links: ["https://www.sciencedirect.com/science/article/pii/S0747563210001606", "https://doi.org/10.1016/j.chb.2010.05.031"]
  },
  {
    id: "EVD-024",
    title: "A Systematic Mapping Study of Cognitive Load Theory in Computing Education",
    authors: "Duran et al.",
    year: 2022,
    kind: "systematic-review",
    journal: "ACM Transactions on Computing Education",
    doi: "10.1145/3483843",
    usefulConclusion: "Cognitive load theory is often cited in computing education, but measurement is often weak.",
    limits: "Computing education, not general HCI.",
    confidence: "moderate",
    links: ["https://dl.acm.org/doi/10.1145/3483843", "https://doi.org/10.1145/3483843"]
  },
  {
    id: "EVD-025",
    title: "What is the effect of dyslexia friendly fonts on reading performance in children with dyslexia?",
    authors: "Azzarello et al.",
    year: 2026,
    kind: "meta-analysis",
    journal: "Annals of Dyslexia",
    doi: "10.1007/s11881-026-00389-8",
    pmid: "42536336",
    usefulConclusion: "Dyslexia-friendly fonts show no consistent reliable reading-performance benefit.",
    limits: "Recent; font-specific.",
    confidence: "high",
    links: ["https://pubmed.ncbi.nlm.nih.gov/42536336/", "https://doi.org/10.1007/s11881-026-00389-8"]
  }
];

export function getEvidenceSource(id: string): EvidenceSource | undefined {
  return EVIDENCE_SOURCES.find((source) => source.id === id);
}
