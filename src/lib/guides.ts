export type Guide = {
  slug: string;
  title: string;
  description: string;
  published: string;
  readMinutes: number;
  keywords: string[];
  sections: { heading: string; body: string[] }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "how-to-read-blood-test-results",
    title: "How to read blood test results in plain English",
    description:
      "A calm walkthrough of values, units, reference ranges, and HIGH/LOW flags — plus how to prepare questions for your clinician. Educational only.",
    published: "2026-12-14",
    readMinutes: 6,
    keywords: [
      "how to read blood test results",
      "explain blood test results",
      "lab results explained",
    ],
    sections: [
      {
        heading: "Start with what is printed on your report",
        body: [
          "Every line on a lab report usually has four pieces: the test name, your value, the unit, and a reference interval printed by that lab. Those printed ranges are specific to the method and lab that ran your sample — they are not universal “internet normals.”",
          "When a portal marks something HIGH or LOW, it is comparing your number to that printed interval. It is a flag for discussion, not an automatic diagnosis.",
        ],
      },
      {
        heading: "Units matter as much as the number",
        body: [
          "The same marker can appear in mg/dL or mmol/L, g/dL or g/L, ng/mL or nmol/L. If you copy a value into a search engine without the unit and the lab’s range, you can scare yourself with the wrong chart.",
          "When you ask for help — from a clinician or an educational tool — include the marker name, value, unit, and the range printed next to it.",
        ],
      },
      {
        heading: "Context the report cannot see",
        body: [
          "Fasting status, pregnancy, altitude, recent exercise, infections, supplements, and medications can all move numbers. A single out-of-range value often needs history and sometimes a retest.",
          "That is why educational explainers should help you prepare questions, not replace the clinician who ordered the panel.",
        ],
      },
      {
        heading: "A practical checklist before your appointment",
        body: [
          "Bring the full PDF or printout, not only the portal summary.",
          "Circle the values outside the printed range and note any symptoms or meds that changed since the last draw.",
          "Ask: Does this match my history? Do we need a retest? What would change management?",
        ],
      },
    ],
  },
  {
    slug: "cbc-blood-test-explained",
    title: "CBC blood test explained: WBC, RBC, hemoglobin, hematocrit, platelets",
    description:
      "Plain-English overview of a complete blood count — what each common line measures and what HIGH/LOW flags usually mean for a conversation with your doctor.",
    published: "2026-12-14",
    readMinutes: 7,
    keywords: ["CBC explained", "complete blood count", "hemoglobin high low"],
    sections: [
      {
        heading: "What a CBC is for",
        body: [
          "A complete blood count looks at red cells, white cells, and platelets. Clinicians use it as a broad screen — for example when checking anemia, infection patterns, or clotting-related concerns — always in context of symptoms and history.",
        ],
      },
      {
        heading: "Hemoglobin and hematocrit",
        body: [
          "Hemoglobin carries oxygen. Hematocrit is the share of blood made of red cells. Low values are often discussed in the context of anemia; high values can appear with dehydration or other conditions. Only your clinician can interpret your case.",
        ],
      },
      {
        heading: "WBC (white blood cells)",
        body: [
          "White cells help fight infection and respond to inflammation. A high or low WBC can have many explanations — from a short illness to medication effects. Trends and differential counts (if present) matter more than one isolated number.",
        ],
      },
      {
        heading: "Platelets",
        body: [
          "Platelets help form clots. Markedly high or low counts are worth clinician review, especially with bleeding, bruising, or other concerning symptoms. Do not change medications based on an educational summary.",
        ],
      },
      {
        heading: "How ExplainMyLabs uses CBC lines",
        body: [
          "When you paste a CBC, we compare extractable numbers to the reference ranges printed on your report and explain them in plain English for education. We do not diagnose anemia or infection.",
        ],
      },
    ],
  },
  {
    slug: "high-tsh-lab-results-questions",
    title: "High TSH on lab results: questions to ask your doctor",
    description:
      "What a TSH value above the printed reference interval can mean educationally — and a short list of calm questions for your clinician. Not a thyroid diagnosis.",
    published: "2026-12-14",
    readMinutes: 5,
    keywords: ["high TSH", "TSH lab results explained", "thyroid blood test"],
    sections: [
      {
        heading: "What TSH measures (simply)",
        body: [
          "TSH (thyroid-stimulating hormone) is a pituitary signal related to thyroid hormone regulation. Labs print their own reference interval next to your result. “High” means above that printed interval for that method — not a complete thyroid diagnosis by itself.",
        ],
      },
      {
        heading: "Why clinicians rarely look at TSH alone",
        body: [
          "Free T4 (and sometimes Free T3 or antibodies) often sits alongside TSH. Pregnancy, biotin supplements, recent illness, and medications can also affect results. Your clinician combines the panel with symptoms and history.",
        ],
      },
      {
        heading: "Questions worth bringing to the visit",
        body: [
          "Does this TSH match the range your lab considers for someone like me?",
          "Should we look at Free T4 (or other thyroid markers) with this result?",
          "Could any of my medications or supplements affect this number?",
          "When should we retest, and what symptoms should make me call sooner?",
        ],
      },
      {
        heading: "Urgent situations",
        body: [
          "Severe symptoms — such as chest pain, fainting, confusion, or sudden severe illness — need emergency care. Do not wait on an AI or educational summary.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}
