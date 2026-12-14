export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  source: string;
  dateLabel: string;
  region: string;
  href: string;
  image: string;
  imageAlt: string;
};

/**
 * Curated public news about blood tests / biomarkers.
 * Educational roundup only — not medical advice. Links go to original publishers.
 */
export const LAB_NEWS: NewsItem[] = [
  {
    id: "alzheimers-blood",
    title: "Alzheimer’s blood tests move closer to everyday clinic use",
    summary:
      "Lund University researchers report an approved blood test matching cerebrospinal fluid accuracy (≥90%) for Alzheimer’s pathology — with work underway on primary-care pathways.",
    source: "Lund University",
    dateLabel: "Nov 2026",
    region: "Sweden / EU / US / Japan",
    href: "https://www.medicine.lu.se/article/new-study-reinforces-role-blood-tests-diagnosis-alzheimers-disease",
    image: "/images/news-research.jpg",
    imageAlt: "Soft-focus laboratory glassware in warm research light",
  },
  {
    id: "pancreatic-ca19-9",
    title: "Personalized CA19-9 thresholds may spot pancreatic cancer earlier",
    summary:
      "Johns Hopkins work suggests tracking your own CA19-9 trend — not one universal cutoff — improved specificity to 99% in a surveillance cohort. Larger studies still needed.",
    source: "Johns Hopkins Medicine",
    dateLabel: "Dec 2026",
    region: "United States",
    href: "https://www.hopkinsmedicine.org/news/newsroom/news-releases/2026/12/personalized-blood-test-thresholds-may-improve-early-detection-of-pancreatic-cancer",
    image: "/images/news-blood-tube.jpg",
    imageAlt: "Blood collection tube in soft natural window light",
  },
  {
    id: "colorectal-blood",
    title: "Danish blood test shows promise for colorectal cancer screening",
    summary:
      "University of Copenhagen and North Zealand Hospital report 89% detection of colorectal cancer and 98% correct rule-outs in controls — early work, larger trials ongoing.",
    source: "Medical Xpress / Univ. of Copenhagen",
    dateLabel: "Dec 2026",
    region: "Denmark",
    href: "https://medicalxpress.com/news/2026-12-blood-colorectal-cancer-colonoscopies.html",
    image: "/images/about-hands.jpg",
    imageAlt: "Hands holding a printed lab panel in soft daylight",
  },
  {
    id: "insulin-proteins",
    title: "Blood protein panel may better flag insulin resistance",
    summary:
      "A 13-protein model plus routine markers predicted clamp-measured insulin sensitivity and future diabetes risk in UK Biobank analyses — not a routine NHS test yet.",
    source: "Diabetes.co.uk",
    dateLabel: "Nov 2026",
    region: "UK / global research",
    href: "https://www.diabetes.co.uk/news/2026/nov/new-blood-protein-panel-could-improve-detection-of-insulin-resistance.html",
    image: "/images/news-metabolic.jpg",
    imageAlt: "Warm kitchen wellness scene with citrus and checklist",
  },
];
