import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const documents = {
  resume: {
    fileName: "resume.pdf",
    downloadName: "Байдин Константин - Резюме.pdf",
  },
  portfolio: {
    fileName: "portfolio.pdf",
    downloadName: "Байдин Константин - Executive Portfolio.pdf",
  },
  "confirmed-results": {
    fileName: "confirmed-results.pdf",
    downloadName: "Байдин Константин - Подтвержденные результаты.pdf",
  },
} as const;

function buildContentDisposition(downloadName: string) {
  const fallbackName = downloadName
    .replace(/[^\x20-\x7E]+/g, "")
    .replace(/\s+/g, " ")
    .trim() || "download.pdf";

  const encodedName = encodeURIComponent(downloadName);
  return `attachment; filename="${fallbackName}"; filename*=UTF-8''${encodedName}`;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ document: string }> },
) {
  const { document } = await context.params;
  const target = documents[document as keyof typeof documents];

  if (!target) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), "public", "documents", target.fileName);
  const fileBuffer = await fs.readFile(filePath);

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": buildContentDisposition(target.downloadName),
      "Cache-Control": "no-store",
    },
  });
}
