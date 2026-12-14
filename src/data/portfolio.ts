export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  publisher: string;
  year: number;
  volumePages: string;
  doi: string;
  role: "First Author" | "Co-Author";
  metrics: string[];
  summary: string;
  figureImage?: string;
  figureLabel?: string;
  figureAlt?: string;
  figureCaption?: string;
  bibtex: string;
}

export interface ProofMedia {
  src: string;
  caption: string;
}

export interface EvidenceEntry {
  id: string;
  category:
    | "ACME R&D Intelligence"
    | "ACME Star Performer"
    | "ACME Unparallel"
    | "Campus and Conference Programs";
  title: string;
  issuer: string;
  date: string;
  src: string;
  caption: string;
  isBannerStrip?: boolean;
}

export interface Competency {
  category: string;
  title: string;
  evidence: string;
  tools: string[];
}

export interface RndModule {
  id: string;
  name: string;
  domain: "Formulation & Biopharmaceutics" | "Analytical & Regulatory" | "Process & Statistics";
  summary: string;
  methods: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  credentialId?: string;
  proofImages?: ProofMedia[];
}

export const PROFILE = {
  name: "Md. Saidul Islam Ropak",
  shortName: "M. Saidul Islam Ropak",
  roleLine: "Analytical R&D Scientist · MS in Chemistry · AI/ML in Chemistry",
  headline: "Bridging analytical chemistry, porous materials, and scientific AI systems",
  intro:
    "Executive in Analytical Research & Development (ARD) at The ACME Laboratories Ltd. specializing in ICH Q2 method validation, pharmaceutical instrumentation, GLP/cGMP compliance, and AI-enabled scientific software.",
  location: "Dhaka, Bangladesh",
  email: "ropak41432@gmail.com",
  phone: "+880 1891-752447",
  cvPath: "/Md_Saidul_Islam_Ropak_CV.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/saidulislamropak/",
    orcid: "https://orcid.org/0009-0004-6460-0993",
    scholar: "https://scholar.google.com/citations?view_op=search_authors&mauthors=M.+Saidul+Islam+Ropak",
    github: "https://github.com/msiropak",
  },
  education: [
    {
      degree: "Master of Science (MS) in Chemistry",
      institution: "Mawlana Bhashani Science and Technology University, Tangail-1902, Bangladesh",
      period: "May 2023 – Feb 2025",
      gpa: "3.84 / 4.00",
      rank: "",
      thesis:
        "A Green Approach to Wastewater Treatment: Fe3O4/Sugarcane Bagasse Magnetic Composite for Dye Adsorption (12-credit MS Thesis)",
      coursework: [],
    },
    {
      degree: "Bachelor of Science (BSc Hons.) in Chemistry",
      institution: "Mawlana Bhashani Science and Technology University, Tangail-1902, Bangladesh",
      period: "Feb 2018 – Dec 2023",
      gpa: "3.65 / 4.00",
      rank: "",
      thesis:
        "Modified Sugarcane Bagasse: A Potential Low-Cost Biosorbent for the Comparative Study of the Removal of Cationic and Anionic Dyes from Aquatic Environment (06-credit Project Work)",
      coursework: [],
    },
  ],
  researchInterests: [
    {
      title: "Porous Materials, MOFs & Nanocomposites",
      detail:
        "Synthesis and structural characterization of biopolymer aerogels, magnetic Fe3O4/lignocellulosic composites, and water-stable Metal-Organic Frameworks (ZIF-8, Fe/Cr/Zr/Ti-MOFs) for adsorption and visible-light photocatalysis.",
    },
    {
      title: "AI & Machine Learning for Chemistry",
      detail:
        "Applying Python, QSAR/ADMET modeling, and data-driven predictive models to structure-property relationships, adsorption optimization, and preclinical drug discovery.",
    },
    {
      title: "Computational Chemistry & Drug Design",
      detail:
        "Combining DFT calculations, molecular docking, and molecular dynamics (MD) simulations with DMPK reasoning to investigate host-guest binding and small-molecule reactivity.",
    },
  ],
};

export const PUBLICATIONS: Publication[] = [
  {
    id: "colloids-2025",
    title:
      "Fe3O4/sugarcane bagasse magnetic composite: A low-cost and green adsorbent for enhanced adsorption of Rhodamine B from aqueous solutions",
    authors: "M. Saidul Islam Ropak, F. Yasmin, M. A. Rahaman, U. Salma",
    journal: "Colloids and Surfaces A: Physicochemical and Engineering Aspects",
    publisher: "Elsevier",
    year: 2025,
    volumePages: "704, 135477",
    doi: "10.1016/j.colsurfa.2024.135477",
    role: "First Author",
    metrics: ["Elsevier Q1 · IF 4.9", "93.6% RhB removal", "qm = 106.38 mg/g", "Freundlich R² = 0.9998"],
    summary:
      "Synthesized a magnetically separable Fe3O4/sugarcane bagasse nanocomposite via co-precipitation and characterized it by PXRD (FCC Fe3O4 JCPDS 880315), FT-IR, FE-SEM, VSM, BET, and pHpzc (4.53). Followed pseudo-second-order kinetics (R² = 0.9997) and Freundlich multilayer adsorption, retaining 78.13% removal across four 0.5 M NaOH regeneration cycles.",
    figureImage: "/images/publications/pub-rhb-graphical-abstract.png",
    figureLabel: "Graphical Abstract",
    figureAlt:
      "Published graphical abstract showing Fe3O4/sugarcane bagasse composite preparation, Rhodamine B decolorization, and four-cycle 0.5 M NaOH adsorption-desorption bars",
    figureCaption:
      "Graphical Abstract (Colloids Surf. A 704, 2025, 135477): Fe3O4/SCB magnetic composite synthesis, RhB uptake, and 4-cycle adsorption-desorption regeneration.",
    bibtex: `@article{ropak2025fe3o4,
  title={Fe3O4/sugarcane bagasse magnetic composite: A low-cost and green adsorbent for enhanced adsorption of Rhodamine B from aqueous solutions},
  author={Ropak, M. Saidul Islam and Yasmin, F. and Rahaman, M. A. and Salma, U.},
  journal={Colloids and Surfaces A: Physicochemical and Engineering Aspects},
  volume={704},
  pages={135477},
  year={2025},
  publisher={Elsevier},
  doi={10.1016/j.colsurfa.2024.135477}
}`,
  },
  {
    id: "ajc-2025",
    title:
      "Adsorption of Crystal Violet onto Agricultural Waste-Derived Biosorbents: A Study of Isotherm, Kinetic and Thermodynamic Behaviours",
    authors: "M. S. I. Ropak, M. A. Nopur, M. F. Shikder, U. Salma",
    journal: "Asian Journal of Chemistry",
    publisher: "Asian Publication Corporation",
    year: 2025,
    volumePages: "37(11), 2781–2793",
    doi: "10.14233/ajchem.2025.34580",
    role: "First Author",
    metrics: ["qm (SCB) = 61.35 mg/g", "qm (RH) = 58.82 mg/g", "qm (TW) = 53.19 mg/g", "Langmuir + PSO"],
    summary:
      "Compared sugarcane bagasse (SCB), rice husk (RH), and tea waste (TW) characterized by FTIR, FE-SEM, pHpzc, XRD, and BET at 40 ppm dye, 1 g/L dose, pH 9, and 30 °C. Equilibrium followed the Langmuir isotherm while kinetics matched the pseudo-second-order model with spontaneous negative ΔG°.",
    figureImage: "/images/publications/pub-cv-graphical-abstract.png",
    figureLabel: "Graphical Abstract",
    figureAlt:
      "Graphical abstract for Crystal Violet adsorption showing SCB, RH, and TW FE-SEM micrographs, batch adsorption conditions, and Langmuir qm comparison (61.35, 58.82, 53.19 mg/g)",
    figureCaption:
      "Asian J. Chem. 37(11), 2781–2793 (2025): FE-SEM morphology (Fig. 2), batch parameters, and Langmuir qm comparison.",
    bibtex: `@article{ropak2025crystalviolet,
  title={Adsorption of Crystal Violet onto Agricultural Waste-Derived Biosorbents: A Study of Isotherm, Kinetic and Thermodynamic Behaviours},
  author={Ropak, M. S. I. and Nopur, M. A. and Shikder, M. F. and Salma, U.},
  journal={Asian Journal of Chemistry},
  volume={37},
  number={11},
  pages={2781--2793},
  year={2025},
  doi={10.14233/ajchem.2025.34580}
}`,
  },
  {
    id: "dwt-2026",
    title:
      "Valorization of banana peel and orange peel as low-cost biosorbents for Cu(II), Cr, and Pb(II) removal from aqueous solutions",
    authors: "Md. Jiaur Rahman, Md. Saidul Islam Ropak, Md. Mahfujul Hasan, Umme Salma",
    journal: "Desalination and Water Treatment",
    publisher: "Elsevier",
    year: 2026,
    volumePages: "325, 101660",
    doi: "10.1016/j.dwt.2026.101660",
    role: "Co-Author",
    metrics: ["Elsevier", "Pb(II): 95.0% (BP)", "Cu(II): 91.8% (BP)", "Cr: 86.8% (OP)"],
    summary:
      "Evaluated untreated banana peel (BP) and orange peel (OP) for decentralized heavy-metal remediation across pH gradients. Pre- and post-adsorption SEM and FTIR confirmed porous surface coverage and ion-exchange/complexation via hydroxyl, carboxyl, and carbonyl groups.",
    figureImage: "/images/publications/pub-heavy-metals-graphical-abstract.png",
    figureLabel: "Graphical Abstract",
    figureAlt:
      "Graphical abstract for banana peel and orange peel biosorption showing raw biosorbents, post-adsorption SEM micrographs, and AAS removal efficiencies for Pb(II), Cu(II), and total Cr",
    figureCaption:
      "Desalination and Water Treatment 325 (2026) 101660: Raw BP/OP biosorbents (Fig. 1), metal-loaded SEM (Fig. 12), and AAS maximum removal percentages.",
    bibtex: `@article{rahman2026valorization,
  title={Valorization of banana peel and orange peel as low-cost biosorbents for Cu(II), Cr, and Pb(II) removal from aqueous solutions},
  author={Rahman, Md. Jiaur and Ropak, Md. Saidul Islam and Hasan, Md. Mahfujul and Salma, Umme},
  journal={Desalination and Water Treatment},
  volume={325},
  pages={101660},
  year={2026},
  publisher={Elsevier},
  doi={10.1016/j.dwt.2026.101660}
}`,
  },
];

export const RND_MODULES: RndModule[] = [
  {
    id: "compatibility",
    name: "Drug-Excipient Compatibility",
    domain: "Formulation & Biopharmaceutics",
    summary: "Screens API-excipient chemical interaction mechanisms and flags formulation compatibility risks early.",
    methods: "Functional-group reactivity mapping (Maillard, hydrolysis, oxidation) & thermal/stress rationale",
  },
  {
    id: "pbbm",
    name: "PBBM & Virtual Bioequivalence",
    domain: "Formulation & Biopharmaceutics",
    summary: "Links test and reference dissolution profiles to simulated pharmacokinetic exposure and virtual BE outcomes.",
    methods: "Physiologically-based biopharmaceutics modeling & crossover PK sensitivity checks",
  },
  {
    id: "ivivc",
    name: "IVIVC Correlation",
    domain: "Formulation & Biopharmaceutics",
    summary: "Correlates in vitro dissolution time-courses with in vivo PK plasma profiles per FDA guidance.",
    methods: "Level A, Level B, and Multiple Level C deconvolution/convolution modeling",
  },
  {
    id: "stability",
    name: "Stability Data Extrapolation",
    domain: "Analytical & Regulatory",
    summary: "Estimates shelf life and projects future assay/impurity trends from ICH stability study intervals.",
    methods: "Linear/Arrhenius regression & 95% confidence interval shelf-life boundaries",
  },
  {
    id: "doe",
    name: "DoE Optimization",
    domain: "Process & Statistics",
    summary: "Constructs factorial experimental designs, evaluates multi-factor responses, and ranks optimal conditions.",
    methods: "Full/fractional factorial ANOVA, response surface evaluation & desirability ranking",
  },
  {
    id: "analytical",
    name: "Analytical R&D & USP Column Tool",
    domain: "Analytical & Regulatory",
    summary: "Supports chromatographic method development with structured USP column selectivity comparisons.",
    methods: "USP L-column chemistry matching, hydrophobicity/silanol comparison & ICH Q2 workflows",
  },
  {
    id: "literature",
    name: "Literature & RLD Characterization",
    domain: "Analytical & Regulatory",
    summary: "Synthesizes uploaded publications alongside Orange Book, patent, and DailyMed reference listed drug records.",
    methods: "Evidence extraction, API physicochemical profiling & regulatory reference indexing",
  },
  {
    id: "scaleup",
    name: "Scale-Up & Process Sigma Calculators",
    domain: "Process & Statistics",
    summary: "Calculates manufacturing equipment capacity across dosage forms and evaluates process capability.",
    methods: "Oral solid/liquid/parenteral scaling & DPO, DPMO, yield, Pp, Ppk, Cp, Cpk metrics",
  },
];

export const COMPETENCIES: Competency[] = [
  {
    category: "Chromatography & Spectroscopy",
    title: "Regulated Analytical Method Validation",
    evidence:
      "Execute raw material and finished-product method validation, verification, and transfer for SRA market projects at The ACME Laboratories Ltd.",
    tools: ["HPLC", "UPLC", "UV-Vis", "XRD", "AAS", "GC"],
  },
  {
    category: "Pharmaceutical Quality & Data Integrity",
    title: "GLP / cGMP Compliance & QMS Investigations",
    evidence:
      "Maintain data integrity across protocol-based studies, regulatory deficiency responses, and QMS workflows (LIR, CCR, CAPA, QRM).",
    tools: ["ICH Guidelines", "FDA", "WHO", "GLP / cGMP"],
  },
];

export const AWARDS: CredentialItem[] = [
  {
    title: "Star Performer Award — Q3 2026",
    issuer: "The ACME Laboratories Ltd. (Research & Development Division)",
    date: "Nov 2026",
    detail: "Recognized for high-impact analytical R&D execution and innovation delivery.",
    proofImages: [
      {
        src: "/images/evidence/star-performer-q3-desk.jpg",
        caption: "Star Performer of Q3 2026 crystal trophy and signed recognition certificate",
      },
      {
        src: "/images/evidence/star-performer-q3-stage.jpg",
        caption: "Receiving the Q3 2026 Best Employee / Star Performer award on stage at ACME",
      },
      {
        src: "/images/saidul-ropak-award.jpg",
        caption: "Holding the Q3 2026 Star Performer trophy beneath the Research & Development Division sign",
      },
    ],
  },
  {
    title: "Recognition for Unparallel Performers",
    issuer: "The ACME Laboratories Ltd. (ARD · Jan–Apr 2026 Session)",
    date: "May 2026",
    detail: "Honored for method validation performance on Stringent Regulatory Authority (SRA) market projects.",
    proofImages: [
      {
        src: "/images/evidence/unparallel-performer-award.jpg",
        caption: "Recognition for Unparallel Performers trophy and signed SRA method validation certificate",
      },
      {
        src: "/images/evidence/unparallel-stage.jpg",
        caption: "On-stage award presentation for Unparallel Performers (Jan–Apr 2026)",
      },
      {
        src: "/images/evidence/unparallel-lab-team.jpg",
        caption: "Analytical R&D laboratory team celebration following the Unparallel Performer award",
      },
    ],
  },
  {
    title: "National Science and Technology (NST) Fellowship",
    issuer: "Ministry of Science and Technology, Govt. of Bangladesh",
    date: "2024 – 2025",
    detail: "Competitive national research fellowship awarded for MS Chemistry thesis research (Merit #183).",
    proofImages: [
      {
        src: "/images/evidence/nst-fellowship-2024.jpg",
        caption: "Official Ministry of Science & Technology NST Fellowship FY 2024–2025 awardee list (Row #183)",
      },
    ],
  },
  {
    title: "Best Research Presentation Award",
    issuer: "ICESRM Conference, MBSTU",
    date: "May 2024",
    detail: "Best Oral Presenter award and appreciation certificate at the International Conference on Environmental Science and Resource Management.",
    proofImages: [
      {
        src: "/images/evidence/icesrm-2024-plaque.jpg",
        caption: "ICESRM 2024 Best Presenter (Oral Presentations) award plaque",
      },
      {
        src: "/images/evidence/icesrm-2024-cert.jpg",
        caption: "ICESRM 2024 Oral Presenter Certificate of Appreciation",
      },
    ],
  },
];

export const CERTIFICATIONS: CredentialItem[] = [
  {
    title: "Data Analyst Job Ready Bootcamp (Batch 2624)",
    issuer: "Data Solution 360",
    date: "Oct 2026",
    detail: "Six-month intensive covering data cleaning, statistical analysis, visualization, Python, SQL, Power BI, and Excel.",
    credentialId: "DS360DABC2624MSIR17",
    proofImages: [
      {
        src: "/images/evidence/cert-data-analyst.jpg",
        caption: "Certificate of Achievement — Data Analyst Job Ready Bootcamp (ID: DS360DABC2624MSIR17)",
      },
      {
        src: "/images/evidence/cert-data-analyst-transcript.jpg",
        caption:
          "Official Transcript — Data Analyst Job Ready Bootcamp (Batch 2624: Excel, Power BI, SQL, Python)",
      },
    ],
  },
  {
    title: "Drug Metabolism & Pharmacokinetics (DMPK) Science in Drug Discovery",
    issuer: "ORIYET",
    date: "Oct 2026",
    detail: "Virtual course led by Dr. Rauful Alam (UChicago) and Dr. Masud Parvez (Clinical Pharmacology).",
    proofImages: [
      {
        src: "/images/evidence/cert-dmpk-oriyet.jpg",
        caption: "ORIYET Certificate of Completion — DMPK Science in Drug Discovery (Oct 2026)",
      },
    ],
  },
  {
    title: "Enhancing Productivity & Operational Excellence (TQM Approach)",
    issuer: "The ACME Laboratories Ltd. & Mind Works",
    date: "Jul 2026",
    detail: "Total Quality Management principles for industrial and R&D workflows.",
    proofImages: [
      {
        src: "/images/evidence/cert-tqm-acme.jpg",
        caption: "Certificate of Participation — Enhancing Productivity & Operational Excellence (TQM), July 2026",
      },
      {
        src: "/images/evidence/cert-tqm-session.jpg",
        caption:
          "Workshop cohort — Enhancing Productivity & Operational Excellence (TQM), The ACME Laboratories Ltd. & Mind Works",
      },
    ],
  },
  {
    title: "PowerPoint Mastery with AI — From Basic to Pro",
    issuer: "Excel e-School",
    date: "May 2026",
    detail: "AI-assisted scientific presentation structuring and executive deck communication.",
    proofImages: [
      {
        src: "/images/evidence/cert-ppt-ai.jpg",
        caption: "Certificate of Completion — PowerPoint Mastery with AI (May 2026)",
      },
    ],
  },
  {
    title: "Computer Fundamentals and Office Applications (MS Word, PowerPoint, Excel)",
    issuer: "EDGE Project, Bangladesh Computer Council · Dept. of ICT, MBSTU",
    date: "Sep 2025",
    detail: "60-hour training under the Digital Skills4Students program (Aug–Nov 2024).",
    credentialId: "EDGE-DSTS-127-2571-00022",
    proofImages: [
      {
        src: "/images/evidence/cert-edge-office.jpg",
        caption:
          "EDGE Project / Bangladesh Computer Council Certificate — Computer Fundamentals and Office Applications (EDGE-DSTS-127-2571-00022)",
      },
    ],
  },
  {
    title: "Basic Programming with Python",
    issuer: "EDGE Project, Bangladesh Computer Council · Dept. of CSE, MBSTU",
    date: "May 2025",
    detail: "60-hour Python programming training under the Digital Skills4Students program (Aug–Nov 2024).",
    credentialId: "EDGE-DSTS-114-3531-00009",
    proofImages: [
      {
        src: "/images/evidence/cert-edge-python.jpg",
        caption:
          "EDGE Project / Bangladesh Computer Council Certificate — Basic Programming with Python (EDGE-DSTS-114-3531-00009)",
      },
    ],
  },
  {
    title: "Basic to Advanced Computer-Aided Drug Design & Discovery",
    issuer: "Panacea Research Center",
    date: "Feb 2024",
    detail: "30-day intensive training in molecular docking, molecular dynamics simulation, and virtual screening.",
    credentialId: "SBDD_JAN15",
    proofImages: [
      {
        src: "/images/evidence/cert-cadd-panacea.jpg",
        caption: "Panacea Research Center Certificate — Computer-Aided Drug Design & Discovery (SBDD_JAN15)",
      },
    ],
  },
  {
    title: "21st Century Employability Skills Development Course (HPGC Preliminary)",
    issuer: "CKH Network & Wadhwani Foundation",
    date: "Aug 2020",
    detail:
      "100-hour employability curriculum covering 8 workplace modules, 10 quizzes, and simulation assessments (Score: 78%).",
    proofImages: [
      {
        src: "/images/evidence/cert-ckh-employability.jpg",
        caption:
          "CKH Network & Wadhwani Foundation Certificate of Achievement — 21st Century Employability Skills (27 Aug 2020)",
      },
    ],
  },
  {
    title: "Young Professional Smartification (Level 1 to 4)",
    issuer: "Smartifier Training & Consultation",
    date: "Aug 2020",
    detail:
      "Completed Levels 1–4 (May–Jul 2020): Job Readiness, Office Performance, Office Excellence, and 4IR Soft Skills (>75% in all assessments).",
    proofImages: [
      {
        src: "/images/evidence/cert-yps-level1.jpg",
        caption: "YPS Level 1: Job Readiness — Smartifier Academy (May 2020)",
      },
      {
        src: "/images/evidence/cert-yps-level2.jpg",
        caption: "YPS Level 2: Office Performance — Smartifier Academy (June 2020)",
      },
      {
        src: "/images/evidence/cert-yps-level3.jpg",
        caption: "YPS Level 3: Office Excellence — Smartifier Academy (July 2020)",
      },
      {
        src: "/images/evidence/cert-yps-level4.jpg",
        caption: "YPS Level 4: 4IR Soft Skills — Smartifier Academy (July 2020)",
      },
    ],
  },
];

export interface LeadershipItem {
  role: string;
  org: string;
  period: string;
  detail: string;
  proofImages?: ProofMedia[];
}

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Vice President",
    org: "MBSTU Career Club (MBSTUCC)",
    period: "May 2022 – Apr 2023",
    detail: "Organized SPOTLIGHT 1.0 university-wide presentation competition (50+ participants, 3 industry judges) and fresher orientation (~150 students).",
    proofImages: [
      {
        src: "/images/evidence/club-vp-mbstucc.jpg",
        caption: "Certificate of Recognition as Vice-President, MBSTU Career Club",
      },
      {
        src: "/images/evidence/club-program-mbstucc.jpg",
        caption: "MBSTU Career Club Orientation & Farewell Ceremony (~150 participants)",
      },
    ],
  },
  {
    role: "Secretary of Event Management",
    org: "MBSTU Career Club (MBSTUCC)",
    period: "Dec 2020 – May 2022",
    detail: "Co-organized Kolome Kolorob inter-university essay competition with 100+ submissions.",
    proofImages: [
      {
        src: "/images/evidence/club-event-mbstucc.jpg",
        caption: "Certificate of Recognition as Secretary of Event Management, MBSTU Career Club",
      },
    ],
  },
  {
    role: "Secretary of Publication and Promotion",
    org: "BADHAN MBSTU Unit",
    period: "Jan 2021 – Jan 2022",
    detail: "Led a Free Blood Group Diagnosis camp serving 100+ students.",
  },
  {
    role: "Program Volunteer",
    org: "Agricultural Olympiad 2020 · Pioneer Hub",
    period: "2020",
    detail: "Awarded Certificate of Achievement for contributing to event coordination at Agricultural Olympiad 2020.",
    proofImages: [
      {
        src: "/images/evidence/club-pioneer-hub.jpg",
        caption: "Certificate of Achievement — Volunteer, Agricultural Olympiad 2020 (Pioneer Hub)",
      },
    ],
  },
];

export const EVIDENCE_GALLERY: EvidenceEntry[] = [
  {
    id: "ev-star-stage",
    category: "ACME Star Performer",
    title: "Q3 2026 Star Performer Award Ceremony",
    issuer: "The ACME Laboratories Ltd.",
    date: "Nov 2026",
    src: "/images/evidence/star-performer-q3-stage.jpg",
    caption: "On-stage recognition ceremony receiving the Q3 2026 Star Performer award from ACME leadership.",
  },
  {
    id: "ev-star-mentor",
    category: "ACME Star Performer",
    title: "R&D Division Recognition with Senior Colleague",
    issuer: "The ACME Laboratories Ltd. (R&D Division)",
    date: "Nov 2026",
    src: "/images/evidence/star-performer-mentor.jpg",
    caption: "Holding the Star Performer Q3 2026 award beneath the Research & Development Division sign.",
  },
  {
    id: "ev-acme-platform",
    category: "ACME R&D Intelligence",
    title: "ACME R&D Intelligence — Platform UI Overview",
    issuer: "The ACME Laboratories Ltd.",
    date: "2026",
    src: "/images/acme-rnd-intelligence.jpg",
    caption:
      "Launch module directory spanning literature review, RLD/API profiling, drug-excipient compatibility, PBBM, IVIVC, stability extrapolation, DoE, USP columns, and scale-up tools. Proprietary company datasets remain private.",
    isBannerStrip: true,
  },
  {
    id: "ev-acme-stage",
    category: "ACME R&D Intelligence",
    title: "ACME R&D Intelligence — Live Stage Presentation",
    issuer: "The ACME Laboratories Ltd.",
    date: "2026",
    src: "/images/saidul-ropak-presentation.jpg",
    caption: "Presenting the Drug-Excipient Compatibility and chemical risk screening module live during the official R&D Directorate Web App Go-Live Celebration.",
  },
  {
    id: "ev-acme-team",
    category: "ACME R&D Intelligence",
    title: "ACME R&D Intelligence Go-Live Launch Team",
    issuer: "The ACME Laboratories Ltd.",
    date: "2026",
    src: "/images/evidence/acme-launch-team.jpg",
    caption: "Official Go-Live celebration with the R&D Directorate and platform co-development team.",
  },
  {
    id: "ev-acme-audience",
    category: "ACME R&D Intelligence",
    title: "R&D Intelligence Launch Auditorium Briefing",
    issuer: "The ACME Laboratories Ltd.",
    date: "2026",
    src: "/images/evidence/acme-launch-audience.jpg",
    caption: "Audience session during the company-wide ACME R&D Intelligence platform launch.",
  },
  {
    id: "ev-unparallel-stage",
    category: "ACME Unparallel",
    title: "Unparallel Performer Ceremony (Jan–Apr 2026)",
    issuer: "The ACME Laboratories Ltd. (ARD)",
    date: "May 2026",
    src: "/images/evidence/unparallel-stage.jpg",
    caption: "Stage award presentation recognizing Analytical R&D performance on SRA projects.",
  },
  {
    id: "ev-unparallel-manager",
    category: "ACME Unparallel",
    title: "Unparallel Performer Award Presentation in ARD",
    issuer: "The ACME Laboratories Ltd. (ARD)",
    date: "May 2026",
    src: "/images/evidence/unparallel-manager.jpg",
    caption: "Receiving the Unparallel Performer recognition inside the Analytical R&D division.",
  },
  {
    id: "ev-unparallel-lab",
    category: "ACME Unparallel",
    title: "Analytical R&D Laboratory Team Celebration",
    issuer: "The ACME Laboratories Ltd. (ARD Lab)",
    date: "May 2026",
    src: "/images/evidence/unparallel-lab-team.jpg",
    caption: "Analytical R&D colleagues celebrating the Unparallel Performer honor inside the lab.",
  },
  {
    id: "ev-unparallel-solo",
    category: "ACME Unparallel",
    title: "Unparallel Performer Trophy Portrait",
    issuer: "The ACME Laboratories Ltd. (ARD)",
    date: "May 2026",
    src: "/images/evidence/unparallel-stage-solo.jpg",
    caption: "Post-ceremony auditorium portrait holding the Unparallel Performer crystal trophy.",
  },
  {
    id: "ev-prog-orientation",
    category: "Campus and Conference Programs",
    title: "MBSTUCC Orientation & Farewell Ceremony (~150 Students)",
    issuer: "MBSTU Career Club",
    date: "Sep 2023",
    src: "/images/evidence/club-program-mbstucc.jpg",
    caption: "MBSTU Career Club orientation ceremony, guest awards, and student workshops.",
    isBannerStrip: true,
  },
  {
    id: "ev-prog-ppt",
    category: "Campus and Conference Programs",
    title: "PowerPoint Presentation Skills Workshop (~80 Students)",
    issuer: "MBSTU Career Club",
    date: "Oct 2023",
    src: "/images/evidence/club-program-ppt.jpg",
    caption: "Workshop training MBSTU undergraduates on dynamic slide design and scientific delivery.",
    isBannerStrip: true,
  },
  {
    id: "ev-prog-bcs",
    category: "Campus and Conference Programs",
    title: "41st BCS Cadre Reception & Career Seminar (~200 Students)",
    issuer: "MBSTU Career Club",
    date: "Oct 2023",
    src: "/images/evidence/club-program-bcs.jpg",
    caption: "Inter-club career seminar and reception featuring multiple invited alumni speakers.",
    isBannerStrip: true,
  },
  {
    id: "ev-bsc-farewell",
    category: "Campus and Conference Programs",
    title: "BSc (Hons.) 8th Batch Farewell Felicitation Crest",
    issuer: "Department of Chemistry, MBSTU",
    date: "2023",
    src: "/images/evidence/bsc-farewell-felicitation.jpg",
    caption: "Department of Chemistry farewell felicitation crest awarded to the 8th Batch (Session: 2017–18) at MBSTU.",
    isBannerStrip: true,
  },
  {
    id: "ev-bsc-project",
    category: "Campus and Conference Programs",
    title: "BSc (Hons.) Research Project Submission",
    issuer: "Department of Chemistry, MBSTU",
    date: "May 2023",
    src: "/images/evidence/bsc-project-submission.jpg",
    caption: "Presenting the 06-credit BSc (Hons.) Project Work Report with supervisor Dr. Md Abdur Rahaman at the Department of Chemistry, MBSTU.",
  },
];

export interface CvSkillRow {
  label: string;
  values: string;
}

export interface CvReference {
  name: string;
  title: string;
  department: string;
  institution: string;
  phone: string;
  email: string;
}

export const CV_DATA = {
  summary:
    "Analytical R&D Executive at The ACME Laboratories Ltd. and MS in Chemistry graduate specializing in ICH Q2 method validation, GLP/cGMP quality systems, AI-driven scientific software, and porous nanocomposite research.",
  researchSummary:
    "Porous Materials & Water-Stable MOFs · Biopolymer Aerogels & Bio-Waste Nanocellulose · Functional Nanocomposites & Photocatalysis · Machine Learning for QSAR/ADMET & Materials Screening",
  researchExperience: [
    {
      role: "Graduate Researcher (MS Thesis), Dept. of Chemistry, MBSTU",
      period: "May 2023 – Feb 2025",
      bullets: [
        "Synthesized Fe3O4/sugarcane bagasse magnetic nanocomposites via co-precipitation and characterized structure/morphology using PXRD, FT-IR, FE-SEM, VSM, BET, and pHpzc.",
        "Designed batch adsorption kinetic, isotherm, thermodynamic, and 4-cycle NaOH regeneration studies (93.6% RhB removal); authored first-author Elsevier Q1 manuscript.",
      ],
    },
    {
      role: "Undergraduate Researcher (BSc Project), Dept. of Chemistry, MBSTU",
      period: "Completed Dec 2023",
      bullets: [
        "Executed UV-Vis spectrophotometry and batch adsorption experiments comparing cationic and anionic dye uptake across pH, dosage, temperature, and contact time.",
        "Co-investigated agricultural waste biosorbents (bagasse, rice husk, tea waste, fruit peels) for dye and heavy-metal (Pb(II), Cu(II), Cr) removal, resulting in two peer-reviewed papers.",
      ],
    },
  ],
  conferencePresentation: {
    title: "Oral Presenter, Int. Conf. on Environmental Science & Resource Management (ICESRM 2024)",
    venue: "Mawlana Bhashani Science and Technology University, Tangail, Bangladesh",
    date: "May 2024",
  },
  experience: [
    {
      role: "Executive, Research and Development (Analytical)",
      org: "The ACME Laboratories Ltd.",
      location: "Dhaka, Bangladesh",
      period: "May 2025 – Present",
      highlights: [
        "Conduct analytical method validation and verification for API and finished products.",
        "Execute analytical method transfers, regulatory deficiency responses, and GLP/cGMP data integrity workflows.",
        "Co-developed the internal ACME R&D Intelligence web platform unifying literature review, API/excipient compatibility, PBBM/IVIVC, stability extrapolation, and DOE.",
      ],
    },
  ],
  educationDetails: [
    {
      degree: "Master of Science (MS) in Chemistry",
      institution: "Mawlana Bhashani Science and Technology University, Bangladesh",
      period: "Date of Completion: 24 Feb 2025",
      cgpa: "3.84 / 4.00",
      thesis:
        "A Green Approach to Wastewater Treatment: Fe3O4/Sugarcane Bagasse Magnetic Composite for Dye Adsorption (12 credits)",
      supervisor: "Dr. Umme Salma",
      highlights: "",
    },
    {
      degree: "Bachelor of Science (BSc Hons.) in Chemistry",
      institution: "Mawlana Bhashani Science and Technology University, Bangladesh",
      period: "Date of Completion: 04 Dec 2023",
      cgpa: "3.65 / 4.00",
      thesis:
        "Modified Sugarcane Bagasse: A Potential Low-Cost Biosorbent for the Comparative Study of the Removal of Cationic and Anionic Dyes from Aquatic Environment (6 credits)",
      supervisor: "Dr. Md Abdur Rahaman",
      highlights: "",
    },
  ],
  skillRows: [
    {
      label: "Analytical & Characterization",
      values: "UV-Vis, AAS, HPLC, GC, FTIR, and XRD",
    },
    {
      label: "Programming & AI/ML",
      values:
        "Python, Django, REST APIs, Machine Learning (QSAR/ADMET & predictive modeling), LangChain, n8n, SQL, Power BI, MS Excel",
    },
    {
      label: "Computational Chemistry",
      values:
        "Gaussian, Avogadro, PyRx, PyMOL, Discovery Studio, Materials Studio (docking, MD simulation)",
    },
    {
      label: "Languages",
      values:
        "Bengali (Native), English (Proficient: scientific writing & technical presentations)",
    },
  ] satisfies CvSkillRow[],
  references: [
    {
      name: "Dr. Umme Salma",
      title: "Associate Professor",
      department: "Department of Chemistry",
      institution: "Mawlana Bhashani Science and Technology University (MBSTU)",
      phone: "+880 1608-257719",
      email: "ummesalma@mbstu.ac.bd",
    },
    {
      name: "Dr. Md Abdur Rahaman",
      title: "Associate Professor",
      department: "Department of Chemistry",
      institution: "Mawlana Bhashani Science and Technology University (MBSTU)",
      phone: "+81 70-9069-2178",
      email: "md.arch27@mbstu.ac.bd",
    },
  ] satisfies CvReference[],
};
