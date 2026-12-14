export type LabMarkerRow = {
  id: string;
  name: string;
  value: string;
  unit: string;
  rangeLow: string;
  rangeHigh: string;
  flag: "" | "H" | "L";
};

export type LabContextFields = {
  drawnDate: string;
  fasting: "" | "yes" | "no" | "unknown";
  sex: "" | "female" | "male" | "other" | "prefer_not";
  ageYears: string;
  notes: string;
};

export const EMPTY_CONTEXT: LabContextFields = {
  drawnDate: "",
  fasting: "",
  sex: "",
  ageYears: "",
  notes: "",
};

let markerIdSeq = 0;

export function newMarkerRow(partial?: Partial<LabMarkerRow>): LabMarkerRow {
  markerIdSeq += 1;
  return {
    id: `marker-${markerIdSeq}`,
    name: "",
    value: "",
    unit: "",
    rangeLow: "",
    rangeHigh: "",
    flag: "",
    ...partial,
  };
}

/** Common starter rows so unlocked users aren’t staring at a blank form. */
export const STARTER_MARKERS: Omit<LabMarkerRow, "id">[] = [
  { name: "Glucose", value: "", unit: "mg/dL", rangeLow: "70", rangeHigh: "99", flag: "" },
  { name: "Hemoglobin", value: "", unit: "g/dL", rangeLow: "", rangeHigh: "", flag: "" },
  { name: "WBC", value: "", unit: "x10^3/uL", rangeLow: "", rangeHigh: "", flag: "" },
  { name: "Platelets", value: "", unit: "x10^3/uL", rangeLow: "", rangeHigh: "", flag: "" },
  { name: "Total Cholesterol", value: "", unit: "mg/dL", rangeLow: "", rangeHigh: "200", flag: "" },
  { name: "LDL", value: "", unit: "mg/dL", rangeLow: "", rangeHigh: "100", flag: "" },
  { name: "HDL", value: "", unit: "mg/dL", rangeLow: "40", rangeHigh: "", flag: "" },
  { name: "Triglycerides", value: "", unit: "mg/dL", rangeLow: "", rangeHigh: "150", flag: "" },
  { name: "TSH", value: "", unit: "mIU/L", rangeLow: "0.40", rangeHigh: "4.50", flag: "" },
  { name: "Creatinine", value: "", unit: "mg/dL", rangeLow: "", rangeHigh: "", flag: "" },
  { name: "ALT", value: "", unit: "U/L", rangeLow: "", rangeHigh: "", flag: "" },
  { name: "Vitamin D 25-OH", value: "", unit: "ng/mL", rangeLow: "30", rangeHigh: "100", flag: "" },
];

export function createStarterRows(): LabMarkerRow[] {
  return STARTER_MARKERS.map((row) => newMarkerRow(row));
}

export function buildPanelTextFromForm(
  context: LabContextFields,
  markers: LabMarkerRow[],
): string {
  const filled = markers.filter((m) => m.name.trim() && m.value.trim());
  const header: string[] = ["Patient lab panel (entered via ExplainMyLabs form)"];

  if (context.drawnDate) header.push(`Drawn / collected: ${context.drawnDate}`);
  if (context.fasting) header.push(`Fasting: ${context.fasting}`);
  if (context.sex) header.push(`Sex (self-reported): ${context.sex}`);
  if (context.ageYears) header.push(`Age (years): ${context.ageYears}`);
  if (context.notes.trim()) header.push(`Notes: ${context.notes.trim()}`);
  header.push("");
  header.push("Marker | Value | Unit | Reference | Flag");

  for (const m of filled) {
    const low = m.rangeLow.trim();
    const high = m.rangeHigh.trim();
    let range = "—";
    if (low && high) range = `(${low}–${high})`;
    else if (low) range = `(>${low})`;
    else if (high) range = `(<${high})`;
    const flag = m.flag ? ` ${m.flag}` : "";
    header.push(
      `${m.name.trim()}  ${m.value.trim()} ${m.unit.trim()}  ${range}${flag}`.replace(/  +/g, "  "),
    );
  }

  return header.join("\n");
}

export function countFilledMarkers(markers: LabMarkerRow[]): number {
  return markers.filter((m) => m.name.trim() && m.value.trim()).length;
}
