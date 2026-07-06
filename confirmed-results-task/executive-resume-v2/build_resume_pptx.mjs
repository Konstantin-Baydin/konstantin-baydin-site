import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";
import { fileURLToPath } from "node:url";

const slideWidth = 1080;
const slideHeight = 1528;

const colors = {
  page: "#F6F4EF",
  surface: "#FFFFFF",
  accent: "#2563EB",
  accentSoft: "#EAF2FF",
  ink: "#111827",
  muted: "#4B5563",
  line: "#E5E7EB",
};

const __filename = fileURLToPath(import.meta.url);
const baseDir = path.dirname(__filename);
const outputDir = path.join(baseDir, "output");
const tmpDir = path.join(baseDir, "tmp");
const pptxPath = path.join(outputDir, "konstantin-baydin-executive-resume-v2.pptx");
const previewPath = path.join(tmpDir, "resume-slide-from-pptx.png");
const photoPath = path.resolve(baseDir, "..", "public", "konstantin-baydin.png");

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

function addTextBox(slide, position, text, style) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    position,
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = text;
  shape.text.style = style;
  return shape;
}

function addCard(slide, position, fill = colors.surface, radius = "rounded-3xl") {
  return slide.shapes.add({
    geometry: "roundRect",
    position,
    fill,
    line: { style: "solid", fill: colors.line, width: 1 },
    borderRadius: radius,
    shadow: "shadow-sm",
  });
}

function addPill(slide, position, text) {
  addCard(slide, position, colors.accentSoft, "rounded-full");
  addTextBox(
    slide,
    {
      left: position.left + 16,
      top: position.top + 9,
      width: position.width - 32,
      height: position.height - 12,
    },
    text,
    {
      fontSize: 16,
      color: colors.ink,
      fontFamily: "Arial",
    },
  );
}

function addMetric(slide, left, top, width, height, value, label) {
  addCard(slide, { left, top, width, height }, colors.surface, "rounded-3xl");
  addTextBox(
    slide,
    { left: left + 20, top: top + 20, width: width - 40, height: 44 },
    value,
    {
      fontSize: 34,
      bold: true,
      color: colors.accent,
      fontFamily: "Arial",
    },
  );
  addTextBox(
    slide,
    { left: left + 20, top: top + 78, width: width - 40, height: 46 },
    label,
    {
      fontSize: 16,
      color: colors.muted,
      fontFamily: "Arial",
    },
  );
}

function addDivider(slide, left, top, width) {
  slide.shapes.add({
    geometry: "line",
    position: { left, top, width, height: 0 },
    line: { style: "solid", fill: colors.line, width: 1 },
    fill: "none",
  });
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  await fs.mkdir(tmpDir, { recursive: true });

  const photoBytes = await fs.readFile(photoPath);

  const presentation = Presentation.create({
    slideSize: { width: slideWidth, height: slideHeight },
  });
  const slide = presentation.slides.add();
  slide.background.fill = colors.page;

  const margin = 40;
  const fullW = slideWidth - margin * 2;

  addCard(slide, { left: margin, top: 34, width: fullW, height: 340 }, colors.surface, "rounded-3xl");
  addTextBox(slide, { left: 62, top: 62, width: 220, height: 28 }, "Executive Resume", {
    fontSize: 16,
    bold: true,
    color: colors.accent,
    fontFamily: "Arial",
  });
  addTextBox(slide, { left: 62, top: 112, width: 560, height: 70 }, "Константин Байдин", {
    fontSize: 56,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });
  addTextBox(
    slide,
    { left: 62, top: 196, width: 580, height: 84 },
    "Руководитель коммерческого направления",
    {
      fontSize: 34,
      bold: true,
      color: colors.ink,
      fontFamily: "Arial",
    },
  );
  addTextBox(
    slide,
    { left: 62, top: 266, width: 520, height: 72 },
    "Строю коммерческие системы роста через аналитику, развитие команды и процессы.",
    {
      fontSize: 20,
      color: colors.muted,
      fontFamily: "Arial",
    },
  );

  slide.images.add({
    blob: photoBytes,
    contentType: "image/png",
    alt: "Константин Байдин",
    fit: "cover",
    geometry: "roundRect",
    borderRadius: "rounded-3xl",
    position: { left: 760, top: 70, width: 238, height: 238 },
  });

  addPill(slide, { left: 62, top: 336, width: 302, height: 42 }, "Телефон  +7 963 340 10 36");
  addPill(slide, { left: 382, top: 336, width: 350, height: 42 }, "Email  konstantin.baydin@gmail.com");
  addPill(slide, { left: 62, top: 388, width: 286, height: 42 }, "Telegram  t.me/k0nstanti");
  addTextBox(
    slide,
    { left: 368, top: 398, width: 340, height: 26 },
    "Санкт-Петербург  |  Удаленно / Гибрид",
    {
      fontSize: 17,
      color: colors.ink,
      fontFamily: "Arial",
    },
  );

  addTextBox(slide, { left: margin, top: 438, width: 340, height: 30 }, "Ключевые достижения", {
    fontSize: 22,
    bold: true,
    color: colors.accent,
    fontFamily: "Arial",
  });

  const metricY1 = 486;
  const metricW = 222;
  const metricH = 124;
  const metricGap = 18;
  const metricX = [40, 280, 520, 760];
  addMetric(slide, metricX[0], metricY1, metricW, metricH, "5 → 10", "рост команды");
  addMetric(slide, metricX[1], metricY1, metricW, metricH, "+4", "старших менеджера");
  addMetric(slide, metricX[2], metricY1, metricW, metricH, "+2", "тимлида");
  addMetric(slide, metricX[3], metricY1, metricW, metricH, "+18%", "рост оборота группы");

  const metricY2 = metricY1 + metricH + metricGap;
  addMetric(slide, metricX[0], metricY2, metricW, metricH, "22 → 42%", "конверсия возврата\nклиентов");
  addMetric(slide, metricX[1], metricY2, metricW, metricH, "+7 млн ₽", "дополнительная\nвыручка");
  addMetric(slide, metricX[2], metricY2, metricW, metricH, "110%", "среднее выполнение\nKPI команды");

  const careerTop = 776;
  addCard(slide, { left: margin, top: careerTop, width: fullW, height: 410 }, colors.surface, "rounded-3xl");
  addTextBox(slide, { left: 62, top: careerTop + 28, width: 250, height: 30 }, "Карьерный путь", {
    fontSize: 22,
    bold: true,
    color: colors.accent,
    fontFamily: "Arial",
  });
  addTextBox(slide, { left: 62, top: careerTop + 66, width: 180, height: 36 }, "Яндекс", {
    fontSize: 28,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });
  addTextBox(
    slide,
    { left: 62, top: careerTop + 108, width: 700, height: 28 },
    "Менеджер  →  Наставник  →  Внутренние проекты  →  Руководитель",
    {
      fontSize: 16,
      bold: true,
      color: colors.muted,
      fontFamily: "Arial",
    },
  );

  addTextBox(slide, { left: 62, top: careerTop + 166, width: 380, height: 32 }, "Руководитель группы продаж", {
    fontSize: 24,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });
  addTextBox(slide, { left: 796, top: careerTop + 166, width: 190, height: 28 }, "Ноябрь 2024 — Март 2026", {
    fontSize: 17,
    color: colors.muted,
    fontFamily: "Arial",
  });
  addDivider(slide, 62, careerTop + 208, 924);
  addTextBox(
    slide,
    { left: 74, top: careerTop + 220, width: 900, height: 104 },
    "• Масштабировал команду с 5 до 10 менеджеров и выстроил систему регулярного менеджмента.\n• Подготовил 4 старших менеджеров и развил 2 тимлидов из внутреннего кадрового резерва.\n• Обеспечил рост оборота на 18%, KPI 110%, конверсию 22 → 42% и запустил Яндекс Бизнес с WhatsApp.",
    {
      fontSize: 14.5,
      color: colors.muted,
      fontFamily: "Arial",
    },
  );

  addTextBox(slide, { left: 62, top: careerTop + 328, width: 300, height: 32 }, "Менеджер по продажам", {
    fontSize: 24,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });
  addTextBox(slide, { left: 768, top: careerTop + 328, width: 218, height: 28 }, "Август 2021 — Октябрь 2024", {
    fontSize: 17,
    color: colors.muted,
    fontFamily: "Arial",
  });
  addDivider(slide, 62, careerTop + 370, 924);
  addTextBox(
    slide,
    { left: 74, top: careerTop + 382, width: 900, height: 92 },
    "• Вошел в число сильнейших менеджеров направления и был повышен до руководителя группы.\n• Инициировал программу наставничества и за 3 месяца вывел 3 сотрудников на план.\n• Разрабатывал обучающие материалы и участвовал в развитии процессов отдела.",
    {
      fontSize: 14.5,
      color: colors.muted,
      fontFamily: "Arial",
    },
  );

  const lowerTop = 1214;
  addCard(slide, { left: margin, top: lowerTop, width: 600, height: 256 }, colors.surface, "rounded-3xl");
  addTextBox(slide, { left: 62, top: lowerTop + 28, width: 300, height: 30 }, "Ключевые компетенции", {
    fontSize: 22,
    bold: true,
    color: colors.accent,
    fontFamily: "Arial",
  });

  const chipRows = [
    [
      ["Регулярный менеджмент", 62, 1270, 172],
      ["Построение процессов", 248, 1270, 180],
      ["Развитие команды", 442, 1270, 158],
    ],
    [
      ["Наставничество", 62, 1316, 146],
      ["Customer Success", 222, 1316, 160],
      ["Развитие базы", 396, 1316, 204],
    ],
    [
      ["Управление продажами", 62, 1362, 192],
      ["CRM / Bitrix24", 268, 1362, 150],
      ["B2B", 432, 1362, 168],
    ],
  ];
  for (const row of chipRows) {
    for (const [label, left, top, width] of row) {
      addCard(slide, { left, top, width, height: 30 }, colors.accentSoft, "rounded-full");
      addTextBox(
        slide,
        { left: left + 10, top: top + 7, width: width - 20, height: 18 },
        label,
        {
          fontSize: 10.8,
          bold: true,
          color: colors.ink,
          fontFamily: "Arial",
          alignment: "center",
        },
      );
    }
  }

  addTextBox(slide, { left: 62, top: 1408, width: 170, height: 22 }, "Аналитика", {
    fontSize: 11.5,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });
  addTextBox(slide, { left: 238, top: 1408, width: 90, height: 22 }, "KPI", {
    fontSize: 11.5,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });
  addTextBox(slide, { left: 340, top: 1408, width: 160, height: 22 }, "Воронка продаж", {
    fontSize: 11.5,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });
  addTextBox(slide, { left: 62, top: 1442, width: 120, height: 22 }, "Обучение", {
    fontSize: 11.5,
    bold: true,
    color: colors.ink,
    fontFamily: "Arial",
  });

  addCard(slide, { left: 660, top: lowerTop, width: 380, height: 256 }, colors.surface, "rounded-3xl");
  addTextBox(slide, { left: 686, top: lowerTop + 28, width: 286, height: 30 }, "Управленческий подход", {
    fontSize: 22,
    bold: true,
    color: colors.accent,
    fontFamily: "Arial",
  });
  addTextBox(
    slide,
    { left: 686, top: lowerTop + 82, width: 320, height: 154 },
    "Работаю через регулярный менеджмент, развитие команды, аналитику и постоянное улучшение процессов.\n\nСоздаю систему, в которой результат становится прогнозируемым и масштабируемым.",
    {
      fontSize: 17,
      color: colors.muted,
      fontFamily: "Arial",
    },
  );

  addDivider(slide, margin, 1492, fullW);
  addTextBox(
    slide,
    { left: margin, top: 1500, width: fullW, height: 18 },
    "Подробные кейсы, система управления и реализованные проекты представлены в Executive Portfolio.",
    {
      fontSize: 13.5,
      color: colors.muted,
      fontFamily: "Arial",
    },
  );

  const png = await presentation.export({ slide, format: "png", scale: 1 });
  await writeBlob(previewPath, png);
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(pptxPath);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
