import { jsPDF } from "jspdf";
import type { AnalysisResult } from "@/lib/types";
import { DISCLAIMER_SHORT } from "@/lib/types";

function stamp() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
}

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function csvEscape(value: string) {
  const normalized = value.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (/[",\n]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

export function exportAnalysisCsv(result: AnalysisResult) {
  const rows: string[][] = [
    ["section", "title", "content"],
    ["summary", result.overall, result.summary],
    ...result.goodNews.map((item, i) => ["good", `Good ${i + 1}`, item]),
    ...(result.verifiedFacts || []).map((f) => [
      "verified_fact",
      `${f.name} (${f.status})`,
      `${f.valueLabel}${f.unit ? ` ${f.unit}` : ""}${f.rangeLabel ? ` · ${f.rangeLabel}` : ""}`,
    ]),
    ...result.markers.map((m) => [
      "marker",
      `${m.name} (${m.status})`,
      `${m.value}${m.unit ? ` ${m.unit}` : ""} — ${m.note}`,
    ]),
    ...result.flags.map((f) => ["flag", `${f.title} [${f.severity}]`, f.why]),
    ...result.possibleAssociations.map((a, i) => ["association", `A${i + 1}`, a]),
    ...result.questionsForDoctor.map((q, i) => ["question", `Q${i + 1}`, q]),
    ["disclaimer", "", DISCLAIMER_SHORT],
  ];

  const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
  downloadBlob(
    `explainmylabs-review-${stamp()}.csv`,
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
}

export function exportAnalysisPdf(result: AnalysisResult) {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const margin = 48;
  const width = 612 - margin * 2;
  let y = margin;

  const write = (text: string, size = 11, gap = 14) => {
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, width);
    for (const line of lines) {
      if (y > 740) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += gap;
    }
  };

  write("ExplainMyLabs — Educational lab panel review", 16, 22);
  write(DISCLAIMER_SHORT, 9, 12);
  y += 8;
  write(`Overall: ${result.overall.replaceAll("_", " ")}`, 12, 16);
  write(result.summary, 11, 14);
  y += 6;
  write("What’s looking okay", 13, 18);
  result.goodNews.forEach((g) => write(`• ${g}`));
  y += 6;
  write("Markers", 13, 18);
  result.markers.forEach((m) =>
    write(`• ${m.name} [${m.status}]: ${m.value}${m.unit ? ` ${m.unit}` : ""} — ${m.note}`),
  );
  y += 6;
  write("Flags", 13, 18);
  result.flags.forEach((f) => write(`• ${f.title} (${f.severity}): ${f.why}`));
  y += 6;
  write("Possible associations (educational)", 13, 18);
  result.possibleAssociations.forEach((a) => write(`• ${a}`));
  y += 6;
  write("Questions for your clinician", 13, 18);
  result.questionsForDoctor.forEach((q) => write(`• ${q}`));

  doc.save(`explainmylabs-review-${stamp()}.pdf`);
}
