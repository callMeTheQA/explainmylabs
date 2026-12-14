/**
 * Client-side PDF text extraction (privacy: file never leaves the browser for parsing).
 * Works for text-based lab PDFs. Scanned/image-only PDFs need OCR (not included yet).
 */

const MAX_PAGES = 40;

export async function extractTextFromPdf(file: File): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const data = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjs.getDocument({ data });
  const pdf = await loadingTask.promise;
  const pageCount = Math.min(pdf.numPages, MAX_PAGES);
  const chunks: string[] = [];

  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const line = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .filter(Boolean)
      .join(" ");
    if (line.trim()) chunks.push(line.trim());
  }

  const text = chunks.join("\n").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  return text;
}

export function isPdfFile(file: File): boolean {
  return (
    file.type === "application/pdf" ||
    file.type.includes("pdf") ||
    file.name.toLowerCase().endsWith(".pdf")
  );
}
