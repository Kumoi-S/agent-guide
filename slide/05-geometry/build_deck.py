#!/usr/bin/env python3
"""Build the P1–P5 geometry prototype for Agent 使用入门."""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_CONNECTOR, MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "Agent使用入门_P1-P5_几何原型.pptx"

SLIDE_W = 13.333
SLIDE_H = 7.5

FONT = "PingFang SC"

BG = "F6F7F9"
WHITE = "FFFFFF"
INK = "17191D"
SUBINK = "4E5660"
MUTED = "737C87"
RULE = "D9DEE4"
SOFT_RULE = "E7EAEE"
PALE = "EEF0F3"

YELLOW = "FFD447"
GOLD = "FFC13B"
AMBER = "F3A31A"
ORANGE = "EE6B3B"
RED = "D83A32"

PALE_YELLOW = "FFF3BE"
PALE_GOLD = "FFE9A6"
PALE_AMBER = "FFE1B0"
PALE_ORANGE = "FBDDCF"
PALE_RED = "F7E2DF"


def rgb(value: str) -> RGBColor:
    return RGBColor.from_string(value)


def add_rect(
    slide,
    x,
    y,
    w,
    h,
    fill,
    *,
    line=None,
    line_width=1,
    rounded=False,
    radius=0.12,
    name=None,
):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE
    shape = slide.shapes.add_shape(
        shape_type, Inches(x), Inches(y), Inches(w), Inches(h)
    )
    if name:
        shape.name = name
    if rounded:
        try:
            shape.adjustments[0] = radius
        except (IndexError, ValueError):
            pass
    if fill is None:
        shape.fill.background()
    else:
        shape.fill.solid()
        shape.fill.fore_color.rgb = rgb(fill)
    if line is None:
        shape.line.fill.background()
    else:
        shape.line.color.rgb = rgb(line)
        shape.line.width = Pt(line_width)
    return shape


def add_shape(
    slide,
    shape_type,
    x,
    y,
    w,
    h,
    fill,
    *,
    line=None,
    line_width=1,
    rotation=0,
    name=None,
):
    shape = slide.shapes.add_shape(
        shape_type, Inches(x), Inches(y), Inches(w), Inches(h)
    )
    if name:
        shape.name = name
    shape.rotation = rotation
    if fill is None:
        shape.fill.background()
    else:
        shape.fill.solid()
        shape.fill.fore_color.rgb = rgb(fill)
    if line is None:
        shape.line.fill.background()
    else:
        shape.line.color.rgb = rgb(line)
        shape.line.width = Pt(line_width)
    return shape


def add_line(
    slide,
    x1,
    y1,
    x2,
    y2,
    color=RULE,
    width=1,
    *,
    name=None,
):
    line = slide.shapes.add_connector(
        MSO_CONNECTOR.STRAIGHT,
        Inches(x1),
        Inches(y1),
        Inches(x2),
        Inches(y2),
    )
    if name:
        line.name = name
    line.line.color.rgb = rgb(color)
    line.line.width = Pt(width)
    return line


def set_east_asian_font(run, font_name=FONT):
    rpr = run._r.get_or_add_rPr()
    for tag in ("a:ea", "a:cs"):
        child = rpr.find(f"{{http://schemas.openxmlformats.org/drawingml/2006/main}}{tag.split(':')[1]}")
        if child is None:
            child = rpr.makeelement(
                f"{{http://schemas.openxmlformats.org/drawingml/2006/main}}{tag.split(':')[1]}",
                {},
            )
            rpr.append(child)
        child.set("typeface", font_name)


def add_text(
    slide,
    x,
    y,
    w,
    h,
    text,
    *,
    size=18,
    color=INK,
    bold=False,
    align=PP_ALIGN.LEFT,
    valign=MSO_ANCHOR.TOP,
    margin=0,
    line_spacing=1.0,
    font=FONT,
    name=None,
    rotation=0,
):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    if name:
        box.name = name
    box.rotation = rotation
    frame = box.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.margin_left = Inches(margin)
    frame.margin_right = Inches(margin)
    frame.margin_top = Inches(margin)
    frame.margin_bottom = Inches(margin)
    frame.vertical_anchor = valign

    lines = str(text).split("\n")
    for index, line in enumerate(lines):
        paragraph = frame.paragraphs[0] if index == 0 else frame.add_paragraph()
        paragraph.alignment = align
        paragraph.line_spacing = line_spacing
        paragraph.space_before = Pt(0)
        paragraph.space_after = Pt(0)
        run = paragraph.add_run()
        run.text = line
        run.font.name = font
        run.font.size = Pt(size)
        run.font.bold = bold
        run.font.color.rgb = rgb(color)
        set_east_asian_font(run, font)
    return box


def add_bg(slide):
    add_rect(slide, 0, 0, SLIDE_W, SLIDE_H, BG, name="背景")


def add_title(slide, title, *, y=0.52, size=31):
    add_text(
        slide,
        0.75,
        y,
        11.9,
        0.6,
        title,
        size=size,
        bold=True,
        name="页面标题",
    )


def add_arrow(slide, x, y, w=0.32, h=0.22, color=AMBER, direction="right"):
    shape_type = MSO_SHAPE.RIGHT_ARROW if direction == "right" else MSO_SHAPE.DOWN_ARROW
    return add_shape(
        slide,
        shape_type,
        x,
        y,
        w,
        h,
        color,
        name="结构箭头",
    )


def add_clock(slide, x, y, size=0.24, color=INK):
    add_shape(slide, MSO_SHAPE.OVAL, x, y, size, size, None, line=color, line_width=1.2)
    cx = x + size / 2
    cy = y + size / 2
    add_line(slide, cx, cy, cx, y + 0.045, color, 1.2)
    add_line(slide, cx, cy, x + size - 0.045, cy, color, 1.2)


def add_placeholder_chart(slide, x, y, w, h):
    add_rect(
        slide,
        x,
        y,
        w,
        h,
        WHITE,
        line=SOFT_RULE,
        name="Lost in the Middle 图片占位外框",
    )
    axis_x = x + 0.52
    axis_y = y + 0.42
    axis_bottom = y + h - 0.38
    axis_right = x + w - 0.32
    add_line(slide, axis_x, axis_y, axis_x, axis_bottom, RULE, 1.2)
    add_line(slide, axis_x, axis_bottom, axis_right, axis_bottom, RULE, 1.2)
    add_text(
        slide,
        x + 0.76,
        y + 1.03,
        w - 1.12,
        1.0,
        "待补\nLost in the Middle\n原始实验图 / 整理图",
        size=15,
        color=MUTED,
        bold=True,
        align=PP_ALIGN.CENTER,
        valign=MSO_ANCHOR.MIDDLE,
        name="Lost in the Middle 待补说明",
    )
    add_text(
        slide,
        axis_x,
        y + h - 0.28,
        0.7,
        0.2,
        "开头",
        size=9,
        color=MUTED,
    )
    add_text(
        slide,
        x + w / 2 - 0.35,
        y + h - 0.28,
        0.7,
        0.2,
        "中部",
        size=9,
        color=MUTED,
        align=PP_ALIGN.CENTER,
    )
    add_text(
        slide,
        axis_right - 0.7,
        y + h - 0.28,
        0.7,
        0.2,
        "结尾",
        size=9,
        color=MUTED,
        align=PP_ALIGN.RIGHT,
    )


def build_cover(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)

    add_rect(slide, 8.28, 0.56, 4.4, 6.38, PALE_YELLOW, name="封面浅黄底块")
    add_rect(slide, 8.75, 1.02, 3.52, 3.52, WHITE, line=INK, line_width=1.6, name="封面方框")
    add_rect(slide, 9.16, 1.43, 2.55, 2.55, YELLOW, name="封面黄色实体块")
    add_rect(slide, 11.38, 1.43, 0.88, 4.54, RED, name="封面红色竖块")
    add_rect(slide, 9.16, 4.32, 1.7, 1.72, GOLD, name="封面琥珀邻接块")
    add_rect(slide, 10.98, 4.55, 1.45, 0.78, ORANGE, name="封面橙色邻接块")

    add_text(
        slide,
        0.82,
        1.36,
        6.65,
        1.0,
        "Agent",
        size=64,
        bold=True,
        name="封面标题英文",
    )
    add_text(
        slide,
        0.82,
        2.42,
        6.55,
        1.16,
        "使用入门",
        size=60,
        bold=True,
        name="封面标题中文",
    )

    return slide


def build_context_page(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)
    add_title(slide, "从网页对话到桌面 Harness", size=29)

    band_y = 1.2
    add_rect(slide, 0.75, band_y, 3.48, 0.62, WHITE, line=RULE, name="历史节点一")
    add_text(
        slide,
        0.95,
        band_y + 0.17,
        3.08,
        0.28,
        "网页 / 手机对话",
        size=14,
        bold=True,
        valign=MSO_ANCHOR.MIDDLE,
    )
    add_arrow(slide, 4.38, band_y + 0.2, color=GOLD)
    add_rect(slide, 4.84, band_y, 3.48, 0.62, WHITE, line=RULE, name="历史节点二")
    add_text(
        slide,
        5.04,
        band_y + 0.17,
        3.08,
        0.28,
        "加入系统提示词",
        size=14,
        bold=True,
        valign=MSO_ANCHOR.MIDDLE,
    )
    add_arrow(slide, 8.47, band_y + 0.2, color=ORANGE)
    add_rect(slide, 8.93, band_y, 3.65, 0.62, INK, name="历史节点三")
    add_text(
        slide,
        9.13,
        band_y + 0.17,
        3.25,
        0.28,
        "桌面 Harness",
        size=14,
        color=WHITE,
        bold=True,
        valign=MSO_ANCHOR.MIDDLE,
    )

    add_text(slide, 0.75, 2.18, 0.55, 0.35, "01", size=17, color=ORANGE, bold=True)
    add_text(
        slide,
        1.22,
        2.08,
        4.72,
        0.92,
        "桌面端的 AI，比网页端\n多了什么功能？有什么用？",
        size=21,
        bold=True,
        line_spacing=1.08,
        name="问题一",
    )

    add_text(slide, 6.92, 2.18, 0.55, 0.35, "02", size=17, color=RED, bold=True)
    add_text(
        slide,
        7.39,
        2.08,
        5.18,
        0.76,
        "怎么利用这些功能，\n提高效率、保证质量？",
        size=21,
        bold=True,
        line_spacing=1.08,
        name="问题二",
    )

    add_rect(slide, 0.75, 3.35, 2.47, 2.68, PALE_AMBER, name="共享工作环境卡片")
    add_text(
        slide,
        0.98,
        3.58,
        2.02,
        0.32,
        "共享工作环境",
        size=18,
        bold=True,
    )
    add_rect(slide, 1.06, 4.18, 1.84, 1.02, None, line=INK, line_width=1.4)
    add_rect(slide, 1.32, 4.45, 0.72, 0.48, YELLOW)
    add_rect(slide, 1.84, 4.55, 0.76, 0.48, ORANGE)
    add_text(
        slide,
        0.98,
        5.48,
        2.02,
        0.32,
        "文件 · 目录 · 已有材料",
        size=12,
        color=SUBINK,
        bold=True,
        align=PP_ALIGN.CENTER,
    )

    add_rect(slide, 3.42, 3.35, 2.47, 2.68, PALE_RED, name="可定制性卡片")
    add_text(
        slide,
        3.65,
        3.58,
        2.02,
        0.32,
        "更强的可定制性",
        size=18,
        bold=True,
    )
    mini_specs = [
        (4.0, "提示词", YELLOW),
        (4.55, "Skill", GOLD),
        (5.1, "工具", RED),
    ]
    for y, label, color in mini_specs:
        add_rect(slide, 3.72, y, 0.18, 0.34, color)
        add_text(
            slide,
            4.02,
            y + 0.015,
            1.45,
            0.31,
            label,
            size=14,
            bold=True,
            valign=MSO_ANCHOR.MIDDLE,
        )
    add_text(
        slide,
        3.65,
        5.48,
        2.02,
        0.32,
        "接入自己的工作方式",
        size=12,
        color=SUBINK,
        bold=True,
        align=PP_ALIGN.CENTER,
    )

    step_data = [
        (6.92, 3.4, YELLOW, INK, "Prompt", "怎么交代"),
        (7.33, 4.34, AMBER, INK, "Context", "给什么信息"),
        (7.74, 5.28, RED, WHITE, "Harness", "如何组织与执行"),
    ]
    for index, (x, y, fill, text_color, title, subtitle) in enumerate(step_data):
        add_rect(slide, x, y, 4.56, 0.68, fill, name=f"第二问路径 {index + 1}")
        add_text(
            slide,
            x + 0.2,
            y + 0.08,
            1.62,
            0.34,
            title,
            size=17,
            color=text_color,
            bold=True,
            valign=MSO_ANCHOR.MIDDLE,
        )
        add_text(
            slide,
            x + 1.86,
            y + 0.1,
            2.35,
            0.3,
            subtitle,
            size=11,
            color=text_color,
            bold=True,
            align=PP_ALIGN.RIGHT,
            valign=MSO_ANCHOR.MIDDLE,
        )
        if index < 2:
            add_arrow(slide, x + 4.64, y + 0.24, 0.18, 0.2, color=ORANGE, direction="down")

    add_text(
        slide,
        6.92,
        6.3,
        5.25,
        0.32,
        "从三个方面初步了解",
        size=13,
        color=SUBINK,
        bold=True,
    )
    return slide


def add_chat_card(
    slide,
    x,
    index,
    accent,
    user_fill,
    title,
    subtitle,
    user_text,
    model_kind,
):
    w = 3.86
    y = 1.78
    h = 4.96
    add_rect(
        slide,
        x,
        y,
        w,
        h,
        WHITE,
        line=RULE,
        name=f"Chat 卡片 {index}",
    )
    add_rect(slide, x, y, w, 0.16, accent, name=f"Chat 顶部强调 {index}")

    add_text(
        slide,
        x + 0.26,
        y + 0.31,
        0.52,
        0.34,
        f"0{index}",
        size=15,
        color=accent,
        bold=True,
    )
    add_text(
        slide,
        x + 0.78,
        y + 0.28,
        2.82,
        0.36,
        title,
        size=18,
        bold=True,
        valign=MSO_ANCHOR.MIDDLE,
    )
    add_text(
        slide,
        x + 0.26,
        y + 0.73,
        3.33,
        0.28,
        subtitle,
        size=11,
        color=SUBINK,
        bold=True,
    )

    add_line(slide, x + 0.26, y + 1.13, x + w - 0.26, y + 1.13, SOFT_RULE, 1)
    add_text(
        slide,
        x + 2.5,
        y + 1.28,
        0.95,
        0.18,
        "用户",
        size=9,
        color=MUTED,
        bold=True,
        align=PP_ALIGN.RIGHT,
    )
    add_rect(
        slide,
        x + 0.26,
        y + 1.5,
        w - 0.52,
        1.08,
        user_fill,
        rounded=True,
        radius=0.08,
        name=f"用户消息 {index}",
    )
    add_text(
        slide,
        x + 0.44,
        y + 1.64,
        w - 0.88,
        0.78,
        user_text,
        size=12.5 if index == 1 else 13,
        color=INK,
        bold=index != 1,
        line_spacing=1.16,
        valign=MSO_ANCHOR.MIDDLE,
    )

    add_text(
        slide,
        x + 0.26,
        y + 2.86,
        0.95,
        0.18,
        "模型",
        size=9,
        color=MUTED,
        bold=True,
    )
    add_rect(
        slide,
        x + 0.26,
        y + 3.08,
        w - 0.52,
        1.42,
        PALE,
        rounded=True,
        radius=0.08,
        name=f"模型消息 {index}",
    )
    if model_kind == "placeholder":
        add_rect(
            slide,
            x + 0.55,
            y + 3.36,
            w - 1.1,
            0.72,
            PALE_RED,
            line=RED,
            line_width=1,
            name="大肥鱼表情包占位",
        )
        add_text(
            slide,
            x + 0.72,
            y + 3.46,
            w - 1.44,
            0.52,
            "待补\n大肥鱼疑惑表情包",
            size=12,
            color=RED,
            bold=True,
            align=PP_ALIGN.CENTER,
            valign=MSO_ANCHOR.MIDDLE,
        )
    else:
        add_clock(slide, x + 0.56, y + 3.52, size=0.28, color=INK)
        add_text(
            slide,
            x + 0.98,
            y + 3.48,
            w - 1.46,
            0.38,
            "已深度思考",
            size=18,
            bold=True,
            valign=MSO_ANCHOR.MIDDLE,
        )
        add_text(
            slide,
            x + 2.52,
            y + 3.58,
            0.88,
            0.24,
            "30s",
            size=11,
            color=ORANGE,
            bold=True,
            align=PP_ALIGN.RIGHT,
            valign=MSO_ANCHOR.MIDDLE,
        )
        add_line(slide, x + 0.55, y + 4.08, x + w - 0.55, y + 4.08, RULE, 1)


def build_chat_page(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)
    add_title(slide, "三种 Prompt，同一项 Slide 任务", size=30)
    add_text(
        slide,
        0.78,
        1.17,
        8.4,
        0.3,
        "先展示常见写法，再分别复制到 Harness 试跑",
        size=14,
        color=SUBINK,
        bold=True,
    )

    add_chat_card(
        slide,
        0.72,
        1,
        YELLOW,
        PALE_YELLOW,
        "一句话许愿",
        "只交代风格、材料与产物",
        "模仿 XXXX 的风格，根据 XXX 的内容，\n给我做一个 HTML Slide",
        "placeholder",
    )
    add_chat_card(
        slide,
        4.54,
        2,
        AMBER,
        PALE_AMBER,
        "自然段堆需求",
        "想到什么，就都写进同一段",
        "待补\n自然段堆需求",
        "thinking",
    )
    add_chat_card(
        slide,
        8.36,
        3,
        RED,
        PALE_RED,
        "结构化",
        "按模板重新整理需求",
        "待补\n按模板整理后的\n结构化 Prompt",
        "thinking",
    )
    return slide


def build_template_page(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)
    add_title(slide, "把任务说清楚：结构化 Prompt", size=31)
    add_text(
        slide,
        0.78,
        1.18,
        9.3,
        0.3,
        "模型厂商普遍推荐的共通写法",
        size=14,
        color=SUBINK,
        bold=True,
    )

    add_rect(slide, 0.75, 1.82, 11.82, 4.66, WHITE, line=SOFT_RULE, name="模板页主体区域")

    add_rect(slide, 1.08, 2.36, 2.15, 1.36, PALE_ORANGE, line=ORANGE, name="第三种 Prompt 入口")
    add_text(
        slide,
        1.3,
        2.58,
        1.72,
        0.33,
        "03",
        size=17,
        color=RED,
        bold=True,
    )
    add_text(
        slide,
        1.72,
        2.58,
        1.25,
        0.33,
        "结构化 Chat",
        size=16,
        bold=True,
    )
    add_text(
        slide,
        1.3,
        3.08,
        1.55,
        0.35,
        "已经整理的需求",
        size=11,
        color=SUBINK,
        bold=True,
    )
    add_arrow(slide, 3.44, 2.93, 0.5, 0.28, color=ORANGE)

    add_rect(slide, 4.35, 2.08, 5.2, 3.95, PALE_YELLOW, name="模板纸张底层")
    add_rect(slide, 4.63, 1.9, 5.2, 3.95, WHITE, line=RULE, name="模板纸张中层")
    add_rect(slide, 4.91, 1.72, 5.2, 3.95, WHITE, line=INK, line_width=1.5, name="模板纸张前层")
    add_text(
        slide,
        5.25,
        2.08,
        1.65,
        0.35,
        "共通模板",
        size=18,
        bold=True,
    )
    add_text(
        slide,
        9.02,
        2.12,
        0.75,
        0.25,
        "待补",
        size=11,
        color=RED,
        bold=True,
        align=PP_ALIGN.RIGHT,
    )
    for y in (2.68, 3.32, 3.96, 4.6):
        add_rect(slide, 5.25, y, 4.48, 0.42, BG, line=SOFT_RULE)
        add_rect(slide, 5.25, y, 0.12, 0.42, GOLD)
    add_text(
        slide,
        5.68,
        2.88,
        3.56,
        1.85,
        "待补\n模板字段与各项说明",
        size=22,
        color=SUBINK,
        bold=True,
        align=PP_ALIGN.CENTER,
        valign=MSO_ANCHOR.MIDDLE,
    )

    add_rect(slide, 10.16, 2.36, 1.92, 1.36, PALE_RED, line=RED, name="模板说明待定区域")
    add_text(
        slide,
        10.4,
        2.58,
        1.43,
        0.3,
        "各项说明",
        size=16,
        bold=True,
    )
    add_text(
        slide,
        10.4,
        3.02,
        1.34,
        0.34,
        "待补",
        size=13,
        color=RED,
        bold=True,
    )

    add_rect(slide, 10.16, 4.06, 1.92, 1.37, PALE_GOLD, line=GOLD, name="整理关系待定区域")
    add_text(
        slide,
        10.4,
        4.28,
        1.43,
        0.3,
        "整理关系",
        size=16,
        bold=True,
    )
    add_text(
        slide,
        10.4,
        4.72,
        1.34,
        0.34,
        "待补",
        size=13,
        color=INK,
        bold=True,
    )

    add_text(
        slide,
        0.98,
        6.03,
        11.35,
        0.3,
        "先用共通模板整理第三种 Prompt，再结合试跑结果评价",
        size=13,
        color=SUBINK,
        bold=True,
    )
    return slide


def add_decision_block(slide, y, accent, label, action, detail):
    add_rect(slide, 0.75, y, 4.72, 1.54, WHITE, line=RULE, name=f"{action}判断块")
    add_rect(slide, 0.75, y, 0.16, 1.54, accent, name=f"{action}强调条")
    add_text(
        slide,
        1.08,
        y + 0.22,
        2.55,
        0.32,
        label,
        size=16,
        bold=True,
    )
    add_text(
        slide,
        3.72,
        y + 0.16,
        1.42,
        0.44,
        action,
        size=22,
        color=accent,
        bold=True,
        align=PP_ALIGN.RIGHT,
    )
    add_text(
        slide,
        1.08,
        y + 0.79,
        4.0,
        0.48,
        detail,
        size=11,
        color=SUBINK,
        bold=True,
        line_spacing=1.1,
    )


def build_rework_page(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)
    add_title(slide, "结果不满意，接着改还是重新跑？", size=31)
    add_text(
        slide,
        0.78,
        1.18,
        11.4,
        0.34,
        "判断标准：这项要求是否本该在任务开始前说清？",
        size=17,
        color=RED,
        bold=True,
    )

    add_text(
        slide,
        0.78,
        1.84,
        4.58,
        0.27,
        "把要求放回它应该在的位置",
        size=12,
        color=MUTED,
        bold=True,
    )
    add_decision_block(
        slide,
        2.2,
        ORANGE,
        "原本就该说清楚的要求",
        "重跑",
        "整理原 Prompt · 清理无用产物 · 新会话执行",
    )
    add_decision_block(
        slide,
        4.08,
        GOLD,
        "执行中新出现 / 临时调整",
        "接着改",
        "在当前对话继续追加，保留已经完成的工作",
    )
    add_text(
        slide,
        0.82,
        5.94,
        4.58,
        0.42,
        "追加修改不是绝对错误，关键是要求属于哪一种。",
        size=11.5,
        color=SUBINK,
        bold=True,
    )

    add_text(
        slide,
        5.88,
        1.84,
        3.8,
        0.27,
        "Lost in the Middle · TACL 2024",
        size=12,
        color=SUBINK,
        bold=True,
    )
    add_placeholder_chart(slide, 5.88, 2.2, 6.66, 2.28)
    add_text(
        slide,
        5.88,
        4.55,
        6.66,
        0.27,
        "相关信息位于上下文中部时，更容易被忽略",
        size=11.5,
        color=SUBINK,
        bold=True,
        align=PP_ALIGN.CENTER,
    )

    add_rect(slide, 5.88, 5.0, 6.66, 1.7, WHITE, line=SOFT_RULE, name="多轮调用对照区域")
    add_text(
        slide,
        6.12,
        5.2,
        1.1,
        0.3,
        "普通多轮",
        size=11,
        color=SUBINK,
        bold=True,
    )
    normal_nodes = [
        (7.28, "用户", PALE_YELLOW),
        (8.67, "模型", PALE),
        (10.06, "用户追加", PALE_GOLD),
        (11.45, "模型", PALE),
    ]
    for x, label, fill in normal_nodes:
        add_rect(slide, x, 5.13, 1.08, 0.42, fill, rounded=True, radius=0.16)
        add_text(
            slide,
            x + 0.08,
            5.2,
            0.92,
            0.25,
            label,
            size=9.5,
            bold=True,
            align=PP_ALIGN.CENTER,
            valign=MSO_ANCHOR.MIDDLE,
        )
    for x in (8.39, 9.78, 11.17):
        add_arrow(slide, x, 5.24, 0.22, 0.16, color=RULE)

    add_text(
        slide,
        6.12,
        5.82,
        1.1,
        0.3,
        "Harness",
        size=11,
        color=SUBINK,
        bold=True,
    )
    harness_nodes = [
        (7.28, "用户", PALE_YELLOW),
        (8.26, "模型", PALE),
        (9.23, "工具", PALE_ORANGE),
        (10.2, "模型", PALE),
        (11.17, "工具", PALE_ORANGE),
        (12.14, "模型", PALE),
    ]
    for x, label, fill in harness_nodes:
        add_rect(slide, x, 5.74, 0.78, 0.42, fill, rounded=True, radius=0.16)
        add_text(
            slide,
            x + 0.04,
            5.81,
            0.7,
            0.25,
            label,
            size=9.5,
            bold=True,
            align=PP_ALIGN.CENTER,
            valign=MSO_ANCHOR.MIDDLE,
        )
    for x in (8.08, 9.05, 10.02, 10.99, 11.96):
        add_arrow(slide, x, 5.85, 0.13, 0.15, color=ORANGE)
    add_text(
        slide,
        7.25,
        6.29,
        5.03,
        0.25,
        "一次发送会展开为多次模型调用，工具返回也会进入上下文",
        size=9.5,
        color=MUTED,
        bold=True,
        align=PP_ALIGN.CENTER,
    )
    return slide


def add_accessibility_titles(prs):
    titles = [
        "Agent 使用入门",
        "从网页对话到桌面 Harness",
        "三种 Prompt，同一项 Slide 任务",
        "把任务说清楚：结构化 Prompt",
        "结果不满意，接着改还是重新跑？",
    ]
    for slide, title in zip(prs.slides, titles):
        slide.name = title


def main():
    prs = Presentation()
    prs.slide_width = Inches(SLIDE_W)
    prs.slide_height = Inches(SLIDE_H)
    prs.core_properties.title = "Agent 使用入门｜P1–P5 几何原型"
    prs.core_properties.subject = "中文 16:9 可编辑 PPTX 原型"
    prs.core_properties.author = "Codex"
    prs.core_properties.keywords = "Agent, Prompt Engineering, 几何, 原型"

    build_cover(prs)
    build_context_page(prs)
    build_chat_page(prs)
    build_template_page(prs)
    build_rework_page(prs)
    add_accessibility_titles(prs)
    prs.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
