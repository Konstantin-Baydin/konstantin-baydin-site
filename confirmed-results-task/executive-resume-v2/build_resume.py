from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


PAGE_W, PAGE_H = A4
MARGIN = 22
CONTENT_W = PAGE_W - MARGIN * 2

BG = HexColor("#F6F4EF")
SURFACE = HexColor("#FFFFFF")
ACCENT = HexColor("#2563EB")
ACCENT_SOFT = HexColor("#EAF2FF")
INK = HexColor("#111827")
MUTED = HexColor("#4B5563")
LINE = HexColor("#E5E7EB")
SHADOW = HexColor("#EEF0F3")

BASE_DIR = Path(__file__).resolve().parent
OUTPUT = BASE_DIR / "output" / "konstantin-baydin-executive-resume-v2.pdf"
PHOTO = BASE_DIR.parent / "public" / "konstantin-baydin.png"
RUNTIME_ROOT = Path.home() / ".cache" / "codex-runtimes" / "codex-primary-runtime" / "dependencies" / "native" / "libreoffice-headless" / "libreoffice" / "LibreOfficeDev.app" / "Contents" / "Resources" / "fonts" / "truetype"
FONT_REGULAR = str(RUNTIME_ROOT / "DejaVuSans.ttf")
FONT_BOLD = str(RUNTIME_ROOT / "DejaVuSans-Bold.ttf")

FONT_NAME = "ExecSans"
FONT_BOLD_NAME = "ExecSansBold"


def draw_card(c, x, y, w, h, radius=18, shadow=True, fill=SURFACE, stroke=LINE):
    if shadow:
        c.setFillColor(SHADOW)
        c.roundRect(x, y - 3, w, h, radius, stroke=0, fill=1)
    c.setFillColor(fill)
    c.setStrokeColor(stroke)
    c.setLineWidth(0.8)
    c.roundRect(x, y, w, h, radius, stroke=1, fill=1)


def draw_label(c, x, y, text, size=9):
    c.setFillColor(ACCENT)
    c.setFont(FONT_BOLD_NAME, size)
    c.drawString(x, y, text)


def draw_paragraph(c, x, y_top, text, width, font=FONT_NAME, size=11, color=MUTED, leading=None):
    if leading is None:
        leading = size * 1.45
    lines = simpleSplit(text, font, size, width)
    c.setFillColor(color)
    c.setFont(font, size)
    y = y_top
    for line in lines:
        c.drawString(x, y, line)
        y -= leading
    return y


def fit_font_size(text, width, base_size, font=FONT_BOLD_NAME, min_size=8):
    size = base_size
    while stringWidth(text, font, size) > width and size > min_size:
        size -= 0.5
    return size


def draw_metric_card(c, x, y, w, h, value, label):
    draw_card(c, x, y, w, h, radius=16)
    value_size = fit_font_size(value, w - 24, 22)
    c.setFillColor(ACCENT)
    c.setFont(FONT_BOLD_NAME, value_size)
    c.drawString(x + 12, y + h - 28, value)
    draw_paragraph(c, x + 12, y + h - 48, label, w - 24, size=9.5, leading=12.5)


def draw_chip(c, x, y, w, h, text):
    draw_card(c, x, y, w, h, radius=14, shadow=False, fill=ACCENT_SOFT, stroke=ACCENT_SOFT)
    size = fit_font_size(text, w - 16, 7.8, font=FONT_BOLD_NAME, min_size=6.2)
    c.setFillColor(INK)
    c.setFont(FONT_BOLD_NAME, size)
    c.drawCentredString(x + w / 2, y + h / 2 - 3, text)


def draw_bullets(c, x, y_top, items, width, size=9.8, leading=12):
    y = y_top
    c.setFillColor(MUTED)
    c.setFont(FONT_NAME, size)
    for item in items:
        lines = simpleSplit(item, FONT_NAME, size, width - 12)
        c.setFillColor(ACCENT)
        c.circle(x + 2.5, y - 3, 1.5, stroke=0, fill=1)
        c.setFillColor(MUTED)
        line_y = y
        for idx, line in enumerate(lines):
            c.drawString(x + 10, line_y, line)
            line_y -= leading
        y = line_y - 1
    return y


def draw_role(c, x, y, w, title, period, items):
    header_h = 22
    c.setFillColor(INK)
    c.setFont(FONT_BOLD_NAME, 11.4)
    c.drawString(x, y, title)
    c.setFillColor(MUTED)
    c.setFont(FONT_NAME, 9.5)
    c.drawRightString(x + w, y, period)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.line(x, y - 8, x + w, y - 8)
    draw_bullets(c, x, y - header_h, items, w, size=8.7, leading=10.6)


def build():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    pdfmetrics.registerFont(TTFont(FONT_NAME, FONT_REGULAR))
    pdfmetrics.registerFont(TTFont(FONT_BOLD_NAME, FONT_BOLD))
    c = canvas.Canvas(str(OUTPUT), pagesize=A4)
    c.setTitle("Константин Байдин - Executive Resume")
    c.setAuthor("OpenAI Codex")
    c.setSubject("Executive Resume")

    c.setFillColor(BG)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)

    y = PAGE_H - MARGIN

    top_h = 186
    top_y = y - top_h
    draw_card(c, MARGIN, top_y, CONTENT_W, top_h, radius=22)

    photo_size = 120
    photo_x = MARGIN + CONTENT_W - photo_size - 16
    photo_y = top_y + top_h - photo_size - 16
    draw_card(c, photo_x, photo_y, photo_size, photo_size, radius=18, shadow=False, fill=ACCENT_SOFT, stroke=ACCENT_SOFT)
    c.drawImage(ImageReader(str(PHOTO)), photo_x, photo_y, photo_size, photo_size, mask="auto", preserveAspectRatio=True, anchor="c")

    text_x = MARGIN + 18
    text_w = CONTENT_W - photo_size - 54
    draw_label(c, text_x, top_y + top_h - 24, "Executive Resume", 9)
    c.setFillColor(INK)
    c.setFont(FONT_BOLD_NAME, 28)
    c.drawString(text_x, top_y + top_h - 58, "Константин Байдин")
    c.setFont(FONT_BOLD_NAME, 16)
    c.drawString(text_x, top_y + top_h - 84, "Руководитель коммерческого направления")
    subtitle = "Строю коммерческие системы роста через аналитику, развитие команды и процессы."
    draw_paragraph(c, text_x, top_y + top_h - 108, subtitle, text_w - 12, size=9.4, leading=11.8)

    pill_y_1 = top_y + 44
    pill_y_2 = top_y + 16
    draw_card(c, text_x, pill_y_1, 170, 20, radius=10, shadow=False, fill=ACCENT_SOFT, stroke=ACCENT_SOFT)
    draw_card(c, text_x + 178, pill_y_1, 208, 20, radius=10, shadow=False, fill=ACCENT_SOFT, stroke=ACCENT_SOFT)
    draw_card(c, text_x, pill_y_2, 160, 20, radius=10, shadow=False, fill=ACCENT_SOFT, stroke=ACCENT_SOFT)
    c.setFillColor(INK)
    c.setFont(FONT_NAME, 8.6)
    c.drawString(text_x + 9, pill_y_1 + 5, "Телефон  +7 963 340 10 36")
    c.drawString(text_x + 187, pill_y_1 + 5, "Email  konstantin.baydin@gmail.com")
    c.drawString(text_x + 9, pill_y_2 + 5, "Telegram  t.me/k0nstanti")
    c.setFont(FONT_NAME, 8.8)
    c.drawString(text_x + 170, pill_y_2 + 5, "Санкт-Петербург  |  Удаленно / Гибрид")

    y = top_y - 14
    draw_label(c, MARGIN + 4, y, "Ключевые достижения", 10)
    y -= 10
    metric_h = 62
    cols = 4
    gap = 10
    metric_w = (CONTENT_W - gap * (cols - 1)) / cols
    metrics = [
        ("5 → 10", "рост команды"),
        ("+4", "старших менеджера"),
        ("+2", "тимлида"),
        ("+18%", "рост оборота группы"),
        ("22 → 42%", "конверсия возврата клиентов"),
        ("+7 млн ₽", "дополнительная выручка"),
        ("110%", "среднее выполнение KPI команды"),
    ]
    metric_y_top = y - metric_h
    for idx, item in enumerate(metrics):
        row = idx // cols
        col = idx % cols
        x = MARGIN + col * (metric_w + gap)
        card_y = metric_y_top - row * (metric_h + gap)
        draw_metric_card(c, x, card_y, metric_w, metric_h, item[0], item[1])
    y = metric_y_top - (len(metrics) // cols) * (metric_h + gap) - 12

    career_h = 248
    career_y = y - career_h
    draw_card(c, MARGIN, career_y, CONTENT_W, career_h, radius=22)
    draw_label(c, MARGIN + 18, career_y + career_h - 24, "Карьерный путь", 10)
    c.setFillColor(INK)
    c.setFont(FONT_BOLD_NAME, 14)
    c.drawString(MARGIN + 18, career_y + career_h - 46, "Яндекс")
    c.setFillColor(MUTED)
    c.setFont(FONT_BOLD_NAME, 9.5)
    c.drawString(MARGIN + 18, career_y + career_h - 66, "Менеджер  →  Наставник  →  Внутренние проекты  →  Руководитель")

    role_x = MARGIN + 18
    role_w = CONTENT_W - 36
    leader_items = [
        "Масштабировал команду с 5 до 10 менеджеров и выстроил систему регулярного менеджмента.",
        "Подготовил 4 старших менеджеров и развил 2 тимлидов из внутреннего кадрового резерва.",
        "Обеспечил рост оборота группы на 18%, среднее выполнение KPI 110%, конверсию 22 → 42% и запустил Яндекс Бизнес с WhatsApp.",
    ]
    sales_items = [
        "Вошел в число сильнейших менеджеров направления и был повышен до руководителя группы.",
        "Инициировал программу наставничества и за 3 месяца вывел 3 сотрудников на план.",
        "Разрабатывал обучающие материалы и участвовал в развитии процессов отдела.",
    ]
    draw_role(c, role_x, career_y + career_h - 92, role_w, "Руководитель группы продаж", "Ноябрь 2024 — Март 2026", leader_items)
    draw_role(c, role_x, career_y + 70, role_w, "Менеджер по продажам", "Август 2021 — Октябрь 2024", sales_items)
    y = career_y - 12

    left_w = 318
    right_w = CONTENT_W - left_w - 10

    comp_h = 122
    comp_y = y - comp_h
    draw_card(c, MARGIN, comp_y, left_w, comp_h, radius=20)
    draw_label(c, MARGIN + 16, comp_y + comp_h - 24, "Ключевые компетенции", 10)
    chips = [
        "Регулярный менеджмент",
        "Построение процессов",
        "Развитие команды",
        "Наставничество",
        "Customer Success",
        "Развитие базы",
        "Управление продажами",
        "CRM / Bitrix24",
        "B2B",
        "Аналитика",
        "KPI",
        "Воронка продаж",
        "Обучение",
    ]
    chip_cols = 3
    chip_gap = 8
    chip_w = (left_w - 32 - chip_gap * (chip_cols - 1)) / chip_cols
    chip_h = 18
    for idx, item in enumerate(chips):
        row = idx // chip_cols
        col = idx % chip_cols
        x = MARGIN + 16 + col * (chip_w + chip_gap)
        yy = comp_y + comp_h - 48 - row * (chip_h + 8)
        draw_chip(c, x, yy, chip_w, chip_h, item)

    approach_h = comp_h
    approach_y = comp_y
    approach_x = MARGIN + left_w + 10
    draw_card(c, approach_x, approach_y, right_w, approach_h, radius=20)
    draw_label(c, approach_x + 16, approach_y + approach_h - 24, "Управленческий подход", 10)
    approach_text = (
        "Работаю через регулярный менеджмент, развитие команды, аналитику "
        "и постоянное улучшение процессов.\n\n"
        "Создаю систему, в которой результат становится прогнозируемым "
        "и масштабируемым."
    )
    ay = approach_y + approach_h - 46
    for paragraph in approach_text.split("\n\n"):
        ay = draw_paragraph(c, approach_x + 16, ay, paragraph, right_w - 32, size=9.2, leading=11.3) - 4

    footer_y = 18
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.line(MARGIN, footer_y + 14, PAGE_W - MARGIN, footer_y + 14)
    c.setFillColor(MUTED)
    c.setFont(FONT_NAME, 8.5)
    c.drawString(
        MARGIN,
        footer_y,
        "Подробные кейсы, система управления и реализованные проекты представлены в Executive Portfolio.",
    )

    c.save()


if __name__ == "__main__":
    build()
