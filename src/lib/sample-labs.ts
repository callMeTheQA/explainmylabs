export type SampleLab = {
  id: string;
  label: string;
  blurb: string;
  text: string;
};

/** Kept under FREE_CHAR_LIMIT (300) so free preview works without unlock. */
export const SAMPLE_LABS: SampleLab[] = [
  {
    id: "cbc",
    label: "CBC sample",
    blurb: "Short complete blood count excerpt",
    text: `CBC — Demo Diagnostics
WBC  6.4  x10^3/uL  (3.8–10.8)
RBC  4.72 x10^6/uL  (4.20–5.80)
Hemoglobin  13.8 g/dL  (13.0–17.0)
Hematocrit  41.2 %  (38.0–50.0)
Platelets  238 x10^3/uL  (150–400)`,
  },
  {
    id: "metabolic",
    label: "Metabolic + lipids",
    blurb: "Short CMP + lipids with a few highs",
    text: `CMP + Lipids (fasting)
Glucose  108 mg/dL  (70–99) HIGH
Creatinine  0.94 mg/dL  (0.60–1.30)
ALT  28 U/L  (7–56)
Total Cholesterol  228 mg/dL  (<200) HIGH
LDL  148 mg/dL  (<100) HIGH
Triglycerides  162 mg/dL  (<150) HIGH`,
  },
  {
    id: "thyroid",
    label: "Thyroid + iron",
    blurb: "Short TSH / ferritin / vitamin D excerpt",
    text: `Thyroid & Iron
TSH  4.9 mIU/L  (0.40–4.50) HIGH
Free T4  1.05 ng/dL  (0.80–1.80)
Ferritin  28 ng/mL  (30–400) LOW
Vitamin D 25-OH  24 ng/mL  (30–100) LOW
B12  412 pg/mL  (200–900)`,
  },
];

export function getSampleById(id: string): SampleLab {
  return SAMPLE_LABS.find((s) => s.id === id) ?? SAMPLE_LABS[0];
}
