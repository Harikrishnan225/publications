export type PublicationCategory =
  | "Research Papers"
  | "Clinical Reviews"
  | "Case Studies"
  | "Academic Journals"
  | "Conference Notes";

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  publishedDate: string;
  journal: string;
  category: PublicationCategory;
  specialty: string;
  readTime: string;
  abstract: string;
  keyTakeaways: string[];
  tags: string[];
  featured?: boolean;
  accent: "blue" | "navy" | "teal" | "slate" | "rose";
}

export const PUBLICATION_CATEGORIES: readonly ("All" | PublicationCategory)[] = [
  "All",
  "Research Papers",
  "Clinical Reviews",
  "Case Studies",
  "Academic Journals",
  "Conference Notes",
] as const;

export const PUBLICATIONS_DATA: Publication[] = [
  {
    id: "pub-hemodynamic-optimization-2026",
    title:
      "Goal-Directed Hemodynamic Optimization in High-Risk Non-Cardiac Surgery: A Multicenter Observational Study",
    authors: [
      "Dr. B. Ranjith Karthekeyan",
      "Dr. G. Kamalakkannan",
      "Dr. S. V. Ramesh",
    ],
    publishedDate: "2026-11-18",
    journal: "Indian Journal of Perioperative Medicine",
    category: "Research Papers",
    specialty: "Anesthesia & Perioperative Care",
    readTime: "12 min read",
    abstract:
      "This observational study evaluates dynamic preload indices and individualized vasopressor titration across 640 high-risk adult surgical patients. Protocols incorporating real-time pulse-pressure variation reduced acute kidney injury incidence by 24% and shortened median post-anesthesia care stay without increasing fluid overload complications.",
    keyTakeaways: [
      "Dynamic preload monitoring outperformed static CVP guidance in major abdominal procedures.",
      "Early norepinephrine titration preserved renal perfusion pressure with lower cumulative crystalloid load.",
      "Structured checklists improved resident adherence to perioperative hemodynamic targets from 62% to 91%.",
    ],
    tags: ["Hemodynamics", "Perioperative", "Fluid Therapy", "Anesthesia"],
    featured: true,
    accent: "blue",
  },
  {
    id: "pub-echo-bedside-shock-2026",
    title:
      "Focused Bedside Echocardiography Protocols for Rapid Differentiation of Undifferentiated Shock in the ICU",
    authors: ["Dr. Joseph Raajesh", "Dr. K. Balamurugan"],
    publishedDate: "2026-10-05",
    journal: "Raamed Journal of Critical Care Insights",
    category: "Clinical Reviews",
    specialty: "Critical Care & Cardiology",
    readTime: "9 min read",
    abstract:
      "A practical synthesis of five-view point-of-care echocardiography for intensivists and postgraduate trainees managing acute hemodynamic instability. The review standardizes image acquisition, pitfall recognition, and rapid algorithmic triage across distributive, cardiogenic, obstructive, and hypovolemic shock phenotypes.",
    keyTakeaways: [
      "A structured 5-minute protocol reaches diagnostic concordance in over 88% of early shock referrals.",
      "IVC collapsibility must always be paired with LVOT VTI and clinical context to avoid misinterpretation.",
      "Annotated cine loops markedly accelerate bedside proficiency during residency rotations.",
    ],
    tags: ["Echocardiography", "ICU", "POCUS", "Shock"],
    accent: "navy",
  },
  {
    id: "pub-difficult-airway-obstetric-2026",
    title:
      "Videolaryngoscopy-Guided Airway Management in Severe Preeclampsia: A Prospective Case Series",
    authors: ["Dr. C. Kumar", "Dr. Ashwanth Narayanan", "Dr. M. Baskaran"],
    publishedDate: "2026-08-22",
    journal: "Journal of Obstetric Anesthesia & Clinical Practice",
    category: "Case Studies",
    specialty: "Obstetric Anesthesia",
    readTime: "7 min read",
    abstract:
      "We document twelve consecutive emergency cesarean deliveries complicated by severe preeclampsia, airway edema, and elevated Mallampati scores. Early adoption of hyperangulated videolaryngoscopy paired with ramped positioning and apneic oxygenation achieved 100% first-attempt intubation success with minimal maternal desaturation.",
    keyTakeaways: [
      "Anticipatory airway edema grading prior to induction lowered crisis escalation rates.",
      "Ramped positioning combined with high-flow nasal oxygen extended safe apnea windows.",
      "Team briefings clarified backup supraglottic and front-of-neck access roles before induction.",
    ],
    tags: ["Airway", "Obstetrics", "Videolaryngoscopy", "Case Series"],
    accent: "teal",
  },
  {
    id: "pub-ecg-arrhythmia-mastery-2026",
    title:
      "Pattern-Recognition Errors in Wide-Complex Tachycardia: Lessons from 1,200 Teaching Electrocardiograms",
    authors: ["Dr. Senthil Kumar", "Dr. K. K. Dinesh Kumar"],
    publishedDate: "2026-07-11",
    journal: "Annals of Clinical Cardiology Education",
    category: "Academic Journals",
    specialty: "Cardiology",
    readTime: "11 min read",
    abstract:
      "Analyzing assessment responses from 1,200 postgraduate medical learners, this study identifies the most frequent cognitive biases during rapid wide-complex tachycardia interpretation. Integrating stepwise morphologic cues with hemodynamic awareness raised diagnostic accuracy from 64% to 89% across follow-up assessments.",
    keyTakeaways: [
      "Over-reliance on patient age and perceived stability drove the majority of ventricular tachycardia misclassifications.",
      "Baseline QRS axis shifts and AV dissociation remained the most underused diagnostic clues.",
      "Spaced-repetition micro-cases improved long-term retention at 90 days.",
    ],
    tags: ["ECG", "Arrhythmia", "Medical Education", "Cardiology"],
    accent: "rose",
  },
  {
    id: "pub-glycemic-variability-2026",
    title:
      "Perioperative Glycemic Variability and Surgical Site Infections in Elective Diabetic Cohorts",
    authors: ["Dr. Babu Elangovan", "Dr. Senthil Vadivel"],
    publishedDate: "2026-05-29",
    journal: "South Asian Journal of Diabetology & Metabolism",
    category: "Research Papers",
    specialty: "Diabetology & Internal Medicine",
    readTime: "10 min read",
    abstract:
      "Mean blood glucose alone fails to capture acute hyperglycemic excursions that impair leukocyte function after surgery. Tracking coefficient of variation during the first 72 postoperative hours across 410 diabetic patients demonstrated a strong independent association with early surgical site infections.",
    keyTakeaways: [
      "Patients with glucose coefficient of variation > 28% experienced nearly double the wound complication rate.",
      "Basal-bolus insulin protocols outperformed sliding-scale regimens in smoothing glucose curves.",
      "Preoperative HbA1c counseling should be paired with inpatient continuous monitoring when feasible.",
    ],
    tags: ["Diabetology", "Glucose Control", "Surgery", "Infection"],
    accent: "slate",
  },
  {
    id: "pub-mechanical-ventilation-ards-2026",
    title:
      "Lung-Protective Ventilation Strategies Beyond Low Tidal Volume: Driving Pressure and PEEP Titration",
    authors: ["Dr. Naveen Alexander", "Dr. T. Shyam"],
    publishedDate: "2026-04-14",
    journal: "Raamed Journal of Critical Care Insights",
    category: "Clinical Reviews",
    specialty: "Pulmonology & Critical Care",
    readTime: "14 min read",
    abstract:
      "A comprehensive bedside guide reviewing current evidence on driving pressure limitation, esophageal manometry, and individualized prone positioning in moderate-to-severe ARDS. The article translates physiologic trial endpoints into concise rounding checklists for multidisciplinary ICU teams.",
    keyTakeaways: [
      "Maintaining driving pressure below 15 cmH2O correlates strongly with reduced ventilator-induced lung injury.",
      "Early prone ventilation for 16-hour sessions requires standardized pressure-injury prevention protocols.",
      "Spontaneous breathing transitions benefit from careful monitoring of P0.1 and inspiratory effort.",
    ],
    tags: ["ARDS", "Ventilation", "PEEP", "Critical Care"],
    accent: "blue",
  },
  {
    id: "pub-digital-simulation-pg-2026",
    title:
      "Hybrid Case-Based Digital Learning for MD/DNB Exam Readiness: Outcomes from the Raamed Curriculum",
    authors: ["Dr. B. Venkatesh", "Mrs. Anchana Babu", "Dr. B. Ranjith Karthekeyan"],
    publishedDate: "2026-03-02",
    journal: "National Medical Education Quarterly",
    category: "Academic Journals",
    specialty: "Medical Education",
    readTime: "8 min read",
    abstract:
      "Evaluating blended learning across partner medical colleges, this paper measures exam confidence, OSCE performance, and topic retention among postgraduate trainees using structured video modules, printed rapid-revision notes, and formative MCQ grand exams over a 12-month cycle.",
    keyTakeaways: [
      "Learners combining video modules with printed rapid-revision notes scored 18% higher on mock viva exams.",
      "Weekly formative MCQs reduced pre-exam anxiety and surfaced high-yield knowledge gaps early.",
      "Asynchronous mobile access drove consistent engagement during demanding clinical postings.",
    ],
    tags: ["E-Learning", "MD/DNB", "Curriculum", "Assessment"],
    accent: "navy",
  },
  {
    id: "pub-hypertension-conference-2025",
    title:
      "Resistant Hypertension in Young Adults: Diagnostic Algorithm Updates from the 2025 Annual Symposium",
    authors: ["Dr. G. Kamalakkannan", "Dr. Senthil Kumar"],
    publishedDate: "2025-12-12",
    journal: "Proceedings of the Raamed Annual Medical Summit",
    category: "Conference Notes",
    specialty: "Cardiology & Internal Medicine",
    readTime: "6 min read",
    abstract:
      "Summary notes from the multidisciplinary resistant hypertension panel, highlighting secondary screening priorities including primary aldosteronism, renovascular stenosis, and obstructive sleep apnea alongside updated combination pharmacotherapy pathways for outpatient clinics.",
    keyTakeaways: [
      "Out-of-office ambulatory blood pressure monitoring remains essential to exclude white-coat resistance.",
      "Aldosterone-to-renin ratio screening should be considered earlier in adults under 40.",
      "Single-pill triple combinations materially improve long-term adherence in routine clinics.",
    ],
    tags: ["Hypertension", "Symposium", "Outpatient", "Guidelines"],
    accent: "teal",
  },
  {
    id: "pub-cardiac-morphology-case-2025",
    title:
      "Anatomical Correlates of Aortic Root Pathology: High-Resolution Specimen Insights for Surgeons",
    authors: ["Dr. M. Baskaran", "Dr. Joseph Raajesh"],
    publishedDate: "2025-10-20",
    journal: "Journal of Cardiothoracic Anatomy & Practice",
    category: "Case Studies",
    specialty: "Cardiothoracic Surgery",
    readTime: "8 min read",
    abstract:
      "Detailed morphologic correlation of bicuspid and tricuspid aortic root variants linking wet-specimen landmarks with preoperative CT angiography. The visual guide helps cardiothoracic fellows anticipate coronary ostial anomalies and conduction-system proximity during valve-sparing procedures.",
    keyTakeaways: [
      "Precise identification of the membranous septum landmark lowers postoperative conduction block risk.",
      "High-resolution photographic correlations bridge textbook diagrams with intraoperative views.",
      "Standardized annular plane measurements improve valve-sizing reproducibility.",
    ],
    tags: ["Cardiac Morphology", "Aortic Root", "Anatomy", "Surgery"],
    accent: "slate",
  },
];

export function formatPublicationDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function buildAmaCitation(pub: Publication): string {
  const year = pub.publishedDate.slice(0, 4);
  return `${pub.authors.join(", ")}. ${pub.title}. ${pub.journal}. ${year}.`;
}
