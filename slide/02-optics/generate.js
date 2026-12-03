"use strict";

const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Agent 使用入门";
pptx.company = "Internal";
pptx.subject = "Agent 使用入门：P1–P5 幻灯片原型";
pptx.title = "Agent 使用入门｜02 Optics";
pptx.lang = "zh-CN";
pptx.theme = {
  headFontFace: "PingFang SC",
  bodyFontFace: "PingFang SC",
  lang: "zh-CN",
};
pptx.defineSlideMaster({
  title: "OPTICS",
  background: { color: "F5F7F8" },
  objects: [
    {
      rect: {
        x: 0,
        y: 0,
        w: 13.333,
        h: 7.5,
        fill: { color: "F5F7F8" },
        line: { color: "F5F7F8", width: 0 },
      },
    },
  ],
});

const C = {
  bg: "F5F7F8",
  white: "FFFFFF",
  ink: "171A1F",
  slate: "4B5560",
  muted: "7A838D",
  hair: "CCD2D7",
  soft: "E6EAED",
  yellow: "F3C845",
  orange: "F28A3A",
  red: "D84B3F",
  yellowPale: "FFF4CC",
  orangePale: "FCE6D7",
  redPale: "F8DFDC",
  coolPale: "ECF0F2",
};

const FONT = {
  sans: "PingFang SC",
  display: "Arial Black",
  serif: "Songti SC",
};

const W = 13.333;
const H = 7.5;

function addText(slide, text, options = {}) {
  const opts = {
    x: 0.7,
    y: 0.7,
    w: 5,
    h: 0.4,
    fontFace: FONT.sans,
    fontSize: 16,
    color: C.ink,
    margin: 0,
    breakLine: false,
    fit: "shrink",
    valign: "mid",
    ...options,
  };
  slide.addText(text, opts);
}

function addRule(slide, x, y, w, color = C.hair, width = 0.75) {
  slide.addShape(pptx.ShapeType.line, {
    x,
    y,
    w,
    h: 0,
    line: { color, width },
  });
}

function addArrow(slide, x1, y1, x2, y2, color = C.slate, width = 1.2) {
  slide.addShape(pptx.ShapeType.line, {
    x: x1,
    y: y1,
    w: x2 - x1,
    h: y2 - y1,
    line: {
      color,
      width,
      beginArrowType: "none",
      endArrowType: "triangle",
    },
  });
}

function addSpectrum(slide, x, y, scale = 1) {
  const bandWidth = 0.31 * scale;
  const bandHeight = 0.065 * scale;
  const colors = [C.yellow, C.orange, C.red];
  colors.forEach((color, index) => {
    slide.addShape(pptx.ShapeType.rect, {
      x: x + index * (bandWidth + 0.055 * scale),
      y,
      w: bandWidth,
      h: bandHeight,
      fill: { color },
      line: { color, transparency: 100 },
    });
  });
}

function addPoint(slide, x, y, diameter = 0.12, color = C.red) {
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x - diameter / 2,
    y: y - diameter / 2,
    w: diameter,
    h: diameter,
    fill: { color },
    line: { color, width: 0 },
  });
}

function addLens(slide, cx, cy, radius, options = {}) {
  const color = options.color || C.slate;
  const rings = options.rings || [1, 0.68, 0.34];
  rings.forEach((ratio, index) => {
    const r = radius * ratio;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: cx - r,
      y: cy - r,
      w: r * 2,
      h: r * 2,
      fill: { color: C.white, transparency: 100 },
      line: {
        color,
        width: index === 0 ? 1.1 : 0.65,
        transparency: index === 0 ? 18 : 35,
      },
    });
  });
  slide.addShape(pptx.ShapeType.line, {
    x: cx - radius * 1.12,
    y: cy,
    w: radius * 2.24,
    h: 0,
    line: { color, width: 0.5, transparency: 48 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: cx,
    y: cy - radius * 1.12,
    w: 0,
    h: radius * 2.24,
    line: { color, width: 0.5, transparency: 48 },
  });
  addPoint(slide, cx, cy, options.pointSize || 0.12, options.pointColor || C.red);
}

function addEyebrow(slide, text, x = 0.74, y = 0.48, color = C.slate) {
  addText(slide, text, {
    x,
    y,
    w: 4.3,
    h: 0.26,
    fontSize: 10.5,
    bold: true,
    color,
    charSpacing: 1.3,
  });
}

function addPageTitle(slide, title, subtitle = "") {
  addText(slide, title, {
    x: 0.72,
    y: 0.7,
    w: 10.8,
    h: 0.72,
    fontSize: 31,
    bold: true,
    breakLine: false,
  });
  if (subtitle) {
    addText(slide, subtitle, {
      x: 9.35,
      y: 0.78,
      w: 3.25,
      h: 0.4,
      fontSize: 12.5,
      color: C.muted,
      align: "right",
    });
  }
  addSpectrum(slide, 0.74, 1.5, 0.9);
}

function addPlaceholder(slide, label, x, y, w, h, options = {}) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.07,
    fill: { color: options.fill || C.coolPale, transparency: options.transparency ?? 0 },
    line: {
      color: options.line || C.hair,
      width: 1,
      dash: options.dash || "dash",
    },
  });
  slide.addShape(pptx.ShapeType.line, {
    x,
    y,
    w,
    h,
    line: { color: options.line || C.hair, width: 0.6, transparency: 35 },
  });
  addText(slide, label, {
    x: x + 0.18,
    y: y + h / 2 - 0.2,
    w: w - 0.36,
    h: 0.4,
    fontFace: options.fontFace || FONT.sans,
    fontSize: options.fontSize || 13,
    bold: options.bold ?? true,
    color: options.color || C.muted,
    align: "center",
  });
}

function slideCover() {
  const slide = pptx.addSlide("OPTICS");

  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.18,
    h: H,
    fill: { color: C.ink },
    line: { color: C.ink, width: 0 },
  });

  addText(slide, "内部实践分享", {
    x: 0.74,
    y: 0.52,
    w: 2.4,
    h: 0.28,
    fontSize: 11,
    bold: true,
    color: C.slate,
    charSpacing: 1.6,
  });

  addText(slide, "Agent", {
    x: 0.68,
    y: 2.14,
    w: 8.4,
    h: 1.06,
    fontFace: FONT.display,
    fontSize: 72,
    color: C.ink,
    bold: true,
  });
  addText(slide, "使用入门", {
    x: 0.75,
    y: 3.18,
    w: 7.4,
    h: 0.92,
    fontSize: 55,
    bold: true,
    color: C.ink,
  });

  addRule(slide, 0.76, 4.63, 5.2, C.ink, 1);
  addSpectrum(slide, 0.78, 4.82, 1.15);

  addLens(slide, 10.3, 3.55, 2.06, {
    color: C.slate,
    pointSize: 0.17,
    pointColor: C.red,
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 8.16,
    y: 5.49,
    w: 1.42,
    h: 1.22,
    line: { color: C.ink, width: 4 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 9.28,
    y: 6.34,
    w: 0.52,
    h: 0.52,
    fill: { color: C.ink },
    line: { color: C.ink, width: 0 },
  });

  return slide;
}

function slideOpeningQuestions() {
  const slide = pptx.addSlide("OPTICS");

  addEyebrow(slide, "使用方式已经改变");
  addPageTitle(slide, "从网页对话，到共享工作环境");

  const leftX = 0.74;
  const midX = 6.05;
  const rightX = 7.16;
  const historyY = 1.86;

  addText(slide, "2022–2023", {
    x: leftX,
    y: historyY,
    w: 1.35,
    h: 0.3,
    fontSize: 13,
    bold: true,
    color: C.orange,
  });
  addText(slide, "网页 / 手机 AI", {
    x: leftX + 1.35,
    y: historyY - 0.03,
    w: 2.15,
    h: 0.4,
    fontSize: 18,
    bold: true,
  });
  addText(slide, "一问一答  ·  系统提示词", {
    x: leftX + 1.35,
    y: historyY + 0.42,
    w: 3.25,
    h: 0.28,
    fontSize: 11.5,
    color: C.slate,
  });
  addText(slide, "ChatGPT · Cherry Studio · OpenWebUI", {
    x: leftX + 1.35,
    y: historyY + 0.75,
    w: 4.15,
    h: 0.25,
    fontSize: 9.5,
    color: C.muted,
  });

  addArrow(slide, midX, historyY + 0.28, rightX - 0.25, historyY + 0.28, C.orange, 2.2);

  addText(slide, "最近大半年", {
    x: rightX,
    y: historyY,
    w: 1.5,
    h: 0.3,
    fontSize: 13,
    bold: true,
    color: C.red,
  });
  addText(slide, "桌面端 Harness", {
    x: rightX + 1.42,
    y: historyY - 0.03,
    w: 3.35,
    h: 0.4,
    fontSize: 18,
    bold: true,
  });
  addText(slide, "共享工作环境  ·  可定制", {
    x: rightX + 1.42,
    y: historyY + 0.42,
    w: 3.4,
    h: 0.28,
    fontSize: 11.5,
    color: C.slate,
  });
  addText(slide, "Claude Code · Codex · WorkBuddy · DeepSeek Harness", {
    x: rightX + 1.42,
    y: historyY + 0.75,
    w: 4.15,
    h: 0.25,
    fontSize: 9.5,
    color: C.muted,
  });

  addRule(slide, 0.74, 3.18, 11.85, C.hair, 0.8);

  slide.addShape(pptx.ShapeType.ellipse, {
    x: -0.65,
    y: 4.42,
    w: 2.1,
    h: 2.1,
    fill: { color: C.orangePale, transparency: 0 },
    line: { color: C.orangePale, width: 0 },
  });
  addText(slide, "01", {
    x: 0.87,
    y: 3.63,
    w: 0.78,
    h: 0.6,
    fontFace: FONT.display,
    fontSize: 28,
    color: C.orange,
    bold: true,
  });
  addText(slide, "多了什么功能？", {
    x: 1.42,
    y: 3.54,
    w: 4.35,
    h: 0.5,
    fontSize: 24,
    bold: true,
  });
  addText(slide, "有什么用？", {
    x: 1.42,
    y: 3.98,
    w: 3.2,
    h: 0.46,
    fontSize: 20,
    color: C.slate,
  });

  const answerY = 4.72;
  addText(slide, "共享工作环境", {
    x: 1.43,
    y: answerY,
    w: 2.15,
    h: 0.38,
    fontSize: 16,
    bold: true,
    color: C.ink,
  });
  addText(slide, "材料与成果在同一个工作区", {
    x: 1.43,
    y: answerY + 0.4,
    w: 3.25,
    h: 0.32,
    fontSize: 12.5,
    color: C.slate,
  });
  addPoint(slide, 1.25, answerY + 0.19, 0.1, C.yellow);

  addText(slide, "可定制性", {
    x: 1.43,
    y: answerY + 1.05,
    w: 2.15,
    h: 0.38,
    fontSize: 16,
    bold: true,
    color: C.ink,
  });
  addText(slide, "开发者提示词  ·  Skill  ·  工具", {
    x: 1.43,
    y: answerY + 1.45,
    w: 3.6,
    h: 0.32,
    fontSize: 12.5,
    color: C.slate,
  });
  addPoint(slide, 1.25, answerY + 1.24, 0.1, C.orange);

  slide.addShape(pptx.ShapeType.line, {
    x: 5.55,
    y: 3.5,
    w: 0,
    h: 3.1,
    line: { color: C.hair, width: 0.8 },
  });

  addLens(slide, 10.18, 5.08, 1.68, {
    color: C.hair,
    rings: [1, 0.72],
    pointSize: 0.13,
    pointColor: C.red,
  });
  addText(slide, "02", {
    x: 6.08,
    y: 3.62,
    w: 0.78,
    h: 0.6,
    fontFace: FONT.display,
    fontSize: 28,
    color: C.red,
    bold: true,
  });
  addText(slide, "怎么利用这些功能，", {
    x: 6.67,
    y: 3.54,
    w: 4.8,
    h: 0.5,
    fontSize: 24,
    bold: true,
  });
  addText(slide, "提高效率、保证质量？", {
    x: 6.67,
    y: 3.98,
    w: 4.75,
    h: 0.46,
    fontSize: 20,
    color: C.slate,
  });

  const engineering = [
    { label: "Prompt", cn: "把任务交代清楚", color: C.yellow },
    { label: "Context", cn: "组织模型看到的信息", color: C.orange },
    { label: "Harness", cn: "让工具与执行接起来", color: C.red },
  ];

  engineering.forEach((item, index) => {
    const y = 4.78 + index * 0.62;
    addPoint(slide, 6.73, y + 0.19, 0.11, item.color);
    addText(slide, `${item.label} Engineering`, {
      x: 6.96,
      y,
      w: 2.6,
      h: 0.34,
      fontSize: 15,
      bold: true,
    });
    addText(slide, item.cn, {
      x: 9.25,
      y,
      w: 2.65,
      h: 0.34,
      fontSize: 12.5,
      color: C.slate,
    });
    if (index < engineering.length - 1) {
      addArrow(slide, 6.73, y + 0.47, 6.73, y + 0.68, item.color, 1.2);
    }
  });

  return slide;
}

function addChatColumn(slide, config) {
  const { x, title, note, prompt, promptKind, response, responseKind, accent } = config;
  const width = 3.42;

  slide.addShape(pptx.ShapeType.rect, {
    x,
    y: 1.75,
    w: width,
    h: 0.07,
    fill: { color: accent },
    line: { color: accent, width: 0 },
  });

  addText(slide, title, {
    x,
    y: 1.95,
    w: 2.65,
    h: 0.42,
    fontSize: 20,
    bold: true,
  });
  addText(slide, note, {
    x: x + 2.2,
    y: 2.03,
    w: 1.22,
    h: 0.26,
    fontSize: 9.5,
    color: C.muted,
    align: "right",
  });

  addText(slide, "用户", {
    x: x + 0.05,
    y: 2.52,
    w: 0.5,
    h: 0.25,
    fontSize: 10.5,
    bold: true,
    color: C.slate,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 0.62,
    y: 2.48,
    w: 2.62,
    h: 1.32,
    rectRadius: 0.11,
    fill: { color: C.white },
    line: { color: C.soft, width: 1 },
  });
  addText(slide, prompt, {
    x: x + 0.84,
    y: 2.66,
    w: 2.16,
    h: 0.9,
    fontSize: promptKind === "simple" ? 12.5 : 13.5,
    color: C.ink,
    bold: promptKind === "simple",
    valign: "mid",
    breakLine: true,
  });
  if (promptKind !== "simple") {
    const rowY = 2.75;
    [0, 1, 2].forEach((row) => {
      slide.addShape(pptx.ShapeType.rect, {
        x: x + 0.84,
        y: rowY + row * 0.26,
        w: 1.4 + row * 0.16,
        h: 0.055,
        fill: { color: row === 1 ? accent : C.hair },
        line: { color: row === 1 ? accent : C.hair, width: 0 },
      });
    });
  }

  addArrow(slide, x + 1.93, 3.86, x + 1.93, 4.18, accent, 1.25);

  addText(slide, "模型", {
    x: x + 0.05,
    y: 4.26,
    w: 0.5,
    h: 0.25,
    fontSize: 10.5,
    bold: true,
    color: C.slate,
  });

  if (responseKind === "image") {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.62,
      y: 4.23,
      w: 2.62,
      h: 1.32,
      rectRadius: 0.11,
      fill: { color: C.orangePale },
      line: { color: C.orange, width: 0.9, dash: "dash" },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 1.54,
      y: 4.43,
      w: 0.74,
      h: 0.74,
      fill: { color: C.white, transparency: 30 },
      line: { color: C.orange, width: 0.9 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: x + 1.75,
      y: 4.66,
      w: 0.32,
      h: 0.23,
      fill: { color: C.orange, transparency: 25 },
      line: { color: C.orange, width: 0 },
    });
    addText(slide, "大肥鱼疑惑表情包 · 待补", {
      x: x + 0.78,
      y: 5.23,
      w: 2.3,
      h: 0.24,
      fontSize: 10,
      color: C.orange,
      bold: true,
      align: "center",
    });
  } else {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.62,
      y: 4.23,
      w: 2.62,
      h: 1.32,
      rectRadius: 0.11,
      fill: { color: C.coolPale },
      line: { color: C.soft, width: 1 },
    });
    [C.yellow, C.orange, C.red].forEach((dotColor, index) => {
      slide.addShape(pptx.ShapeType.ellipse, {
        x: x + 1.53 + index * 0.2,
        y: 4.55,
        w: 0.08,
        h: 0.08,
        fill: { color: dotColor },
        line: { color: dotColor, width: 0 },
      });
    });
    addText(slide, "已深度思考 30s", {
      x: x + 0.82,
      y: 4.84,
      w: 2.22,
      h: 0.34,
      fontSize: 14,
      bold: true,
      color: C.slate,
      align: "center",
    });
  }

  addText(slide, response, {
    x,
    y: 5.74,
    w: width,
    h: 0.5,
    fontSize: 11.5,
    color: C.slate,
    align: "center",
  });
}

function slideThreePrompts() {
  const slide = pptx.addSlide("OPTICS");

  addEyebrow(slide, "Prompt Engineering");
  addPageTitle(slide, "同一个任务，三种交代");
  addText(slide, "同一项 HTML Slide 任务 · 同一份原始材料", {
    x: 8.32,
    y: 0.78,
    w: 4.22,
    h: 0.38,
    fontSize: 12,
    color: C.muted,
    align: "right",
  });

  addChatColumn(slide, {
    x: 0.7,
    title: "一句话许愿",
    note: "需求最少",
    prompt: "模仿 XXXX 的风格，\n根据 XXX 的内容，\n给我做一个 HTML Slide",
    promptKind: "simple",
    response: "具体提示词与参考素材待补",
    responseKind: "image",
    accent: C.yellow,
  });
  addChatColumn(slide, {
    x: 4.57,
    title: "自然段",
    note: "想到就写",
    prompt: "自然段需求\n具体提示词待补",
    promptKind: "paragraph",
    response: "把想到的要求写在同一段里",
    responseKind: "thinking",
    accent: C.orange,
  });
  addChatColumn(slide, {
    x: 8.44,
    title: "结构化",
    note: "按模板整理",
    prompt: "结构化 Prompt\n具体提示词待补",
    promptKind: "structured",
    response: "按模板分栏整理，信息可能更完整",
    responseKind: "thinking",
    accent: C.red,
  });

  [4.25, 8.12].forEach((x) => {
    slide.addShape(pptx.ShapeType.line, {
      x,
      y: 1.94,
      w: 0,
      h: 4.2,
      line: { color: C.hair, width: 0.7 },
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.7,
    y: 6.42,
    w: 11.85,
    h: 0.52,
    rectRadius: 0.05,
    fill: { color: C.white },
    line: { color: C.soft, width: 0.8 },
  });
  addText(slide, "只改变交代方式，观察同一任务的产物", {
    x: 0.94,
    y: 6.53,
    w: 6.5,
    h: 0.28,
    fontSize: 12.5,
    color: C.slate,
  });
  addSpectrum(slide, 11.6, 6.58, 0.78);

  return slide;
}

function slidePromptTemplate() {
  const slide = pptx.addSlide("OPTICS");

  addEyebrow(slide, "Prompt Engineering");
  addPageTitle(slide, "Prompt 的良好实践");
  addText(slide, "讲者归纳", {
    x: 10.75,
    y: 0.77,
    w: 1.78,
    h: 0.34,
    fontSize: 12,
    color: C.orange,
    bold: true,
    align: "right",
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 3.32,
    y: 1.72,
    w: 0,
    h: 4.8,
    line: { color: C.hair, width: 0.8 },
  });

  addText(slide, "把散落的要求，", {
    x: 0.72,
    y: 1.92,
    w: 2.25,
    h: 0.5,
    fontSize: 27,
    bold: true,
  });
  addText(slide, "整理成可复用的结构。", {
    x: 0.72,
    y: 2.48,
    w: 2.32,
    h: 1.02,
    fontSize: 27,
    bold: true,
  });
  addSpectrum(slide, 0.74, 3.7, 0.9);

  const notes = [
    { label: "主流模型厂商普遍建议", color: C.yellow },
    { label: "讲者归纳的共通模板", color: C.orange },
    { label: "第三种 Prompt 的整理方式", color: C.red },
  ];
  notes.forEach((item, index) => {
    const y = 4.06 + index * 0.65;
    addPoint(slide, 0.79, y + 0.13, 0.09, item.color);
    addText(slide, item.label, {
      x: 0.98,
      y,
      w: 2.2,
      h: 0.32,
      fontSize: 12.5,
      color: C.slate,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 3.66,
    y: 1.78,
    w: 8.9,
    h: 4.77,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.soft, width: 1 },
  });

  addText(slide, "主流模型共通的 Prompt 模板", {
    x: 3.96,
    y: 2.02,
    w: 4.45,
    h: 0.36,
    fontSize: 15,
    bold: true,
  });
  addPlaceholder(slide, "模板正文\n待补", 3.96, 2.54, 4.55, 3.47, {
    fill: C.coolPale,
    line: C.slate,
    fontSize: 20,
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 8.79,
    y: 2.19,
    w: 0,
    h: 3.9,
    line: { color: C.hair, width: 0.8 },
  });

  addText(slide, "各部分说明", {
    x: 9.06,
    y: 2.02,
    w: 2.85,
    h: 0.36,
    fontSize: 15,
    bold: true,
  });
  addPlaceholder(slide, "模板项 → 说明\n待补", 9.06, 2.54, 3.14, 1.88, {
    fill: C.orangePale,
    line: C.orange,
    fontSize: 14,
  });

  addText(slide, "第三种 Prompt 的整理结果", {
    x: 9.06,
    y: 4.62,
    w: 3.0,
    h: 0.34,
    fontSize: 14,
    bold: true,
  });
  addPlaceholder(slide, "整理后的结构化 Prompt\n待补", 9.06, 5.04, 3.14, 0.97, {
    fill: C.redPale,
    line: C.red,
    fontSize: 12.5,
  });

  slide.addShape(pptx.ShapeType.ellipse, {
    x: 7.87,
    y: 3.13,
    w: 1.15,
    h: 1.15,
    fill: { color: C.white, transparency: 100 },
    line: { color: C.orange, width: 2 },
  });
  addArrow(slide, 8.96, 3.7, 9.45, 3.7, C.orange, 1.5);
  addPoint(slide, 8.45, 3.7, 0.13, C.red);

  return slide;
}

function addMessageToken(slide, x, y, w, label, fill, line) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.54,
    rectRadius: 0.08,
    fill: { color: fill },
    line: { color: line, width: 0.9 },
  });
  addText(slide, label, {
    x: x + 0.06,
    y: y + 0.08,
    w: w - 0.12,
    h: 0.36,
    fontSize: 10.5,
    bold: true,
    color: C.slate,
    align: "center",
  });
}

function slideForgettingAndTurns() {
  const slide = pptx.addSlide("OPTICS");

  addEyebrow(slide, "Prompt Engineering");
  addPageTitle(slide, "结果不满意，接着改还是重新跑？");
  addText(slide, "依据要求的性质判断", {
    x: 9.65,
    y: 0.77,
    w: 2.88,
    h: 0.34,
    fontSize: 12,
    color: C.muted,
    align: "right",
  });

  addPlaceholder(
    slide,
    "Lost in the Middle\n原图 / 据原图整理图\n待选",
    0.72,
    1.68,
    5.12,
    3.42,
    {
      fill: C.coolPale,
      line: C.slate,
      fontSize: 17,
    },
  );
  addLens(slide, 4.98, 2.36, 0.59, {
    color: C.orange,
    rings: [1, 0.54],
    pointSize: 0.09,
    pointColor: C.red,
  });
  addText(slide, "Liu et al., TACL 2024", {
    x: 0.74,
    y: 5.12,
    w: 2.45,
    h: 0.24,
    fontSize: 9.5,
    color: C.muted,
    fontFace: FONT.sans,
  });

  addPoint(slide, 0.83, 5.53, 0.1, C.yellow);
  addText(slide, "开头 / 结尾：信息通常更易被利用", {
    x: 1.03,
    y: 5.37,
    w: 4.55,
    h: 0.32,
    fontSize: 12.5,
    bold: true,
    color: C.ink,
  });
  addPoint(slide, 0.83, 5.92, 0.1, C.red);
  addText(slide, "中部：重要信息可能没有被稳定利用", {
    x: 1.03,
    y: 5.76,
    w: 4.55,
    h: 0.32,
    fontSize: 12.5,
    bold: true,
    color: C.ink,
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 6.1,
    y: 1.72,
    w: 0,
    h: 4.46,
    line: { color: C.hair, width: 0.8 },
  });

  addText(slide, "普通多轮", {
    x: 6.43,
    y: 1.72,
    w: 1.4,
    h: 0.34,
    fontSize: 16,
    bold: true,
  });
  addText(slide, "要求散落在后续消息里", {
    x: 9.76,
    y: 1.77,
    w: 2.75,
    h: 0.26,
    fontSize: 11,
    color: C.muted,
    align: "right",
  });

  const tokenY = 2.22;
  addMessageToken(slide, 6.43, tokenY, 1.03, "初始\n要求", C.yellowPale, C.yellow);
  addText(slide, "→", {
    x: 7.46,
    y: tokenY + 0.08,
    w: 0.34,
    h: 0.3,
    fontSize: 16,
    color: C.muted,
    align: "center",
  });
  addMessageToken(slide, 7.8, tokenY, 0.76, "…", C.white, C.hair);
  addMessageToken(slide, 8.69, tokenY, 0.82, "修改 1", C.orangePale, C.orange);
  addMessageToken(slide, 9.64, tokenY, 0.82, "修改 2", C.orangePale, C.orange);
  addMessageToken(slide, 10.59, tokenY, 0.76, "…", C.white, C.hair);
  addMessageToken(slide, 11.48, tokenY, 1.03, "近期\n要求", C.redPale, C.red);

  addRule(slide, 6.43, 3.1, 6.05, C.hair, 0.8);

  addText(slide, "Harness 多轮调用", {
    x: 6.43,
    y: 3.31,
    w: 2.35,
    h: 0.34,
    fontSize: 16,
    bold: true,
  });
  addText(slide, "一次发送 ≠ 一次模型调用", {
    x: 9.15,
    y: 3.36,
    w: 3.33,
    h: 0.26,
    fontSize: 11,
    bold: true,
    color: C.red,
    align: "right",
  });

  addMessageToken(
    slide,
    6.43,
    3.92,
    1.13,
    "你的一条\n消息",
    C.yellowPale,
    C.yellow,
  );
  addArrow(slide, 7.61, 4.19, 7.94, 4.19, C.orange, 1.8);

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.96,
    y: 3.73,
    w: 4.52,
    h: 1.72,
    rectRadius: 0.09,
    fill: { color: C.white },
    line: { color: C.slate, width: 1 },
  });
  addText(slide, "Harness", {
    x: 8.17,
    y: 3.87,
    w: 1.15,
    h: 0.3,
    fontSize: 12.5,
    bold: true,
    color: C.slate,
  });
  addMessageToken(slide, 8.2, 4.33, 1.28, "Model", C.orangePale, C.orange);
  addMessageToken(slide, 10.26, 4.33, 1.08, "Tool", C.redPale, C.red);
  slide.addShape(pptx.ShapeType.line, {
    x: 9.5,
    y: 4.51,
    w: 0.72,
    h: 0,
    line: {
      color: C.orange,
      width: 1.3,
      beginArrowType: "triangle",
      endArrowType: "triangle",
    },
  });
  addText(slide, "× n", {
    x: 9.64,
    y: 4.6,
    w: 0.46,
    h: 0.25,
    fontSize: 10,
    bold: true,
    color: C.red,
    align: "center",
  });
  addText(slide, "工具结果回到后续上下文", {
    x: 8.2,
    y: 4.97,
    w: 3.12,
    h: 0.28,
    fontSize: 10.8,
    color: C.slate,
    align: "center",
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.43,
    y: 5.73,
    w: 6.05,
    h: 0.37,
    rectRadius: 0.04,
    fill: { color: C.coolPale },
    line: { color: C.coolPale, width: 0 },
  });
  addText(slide, "工具调用也会累积上下文，位置偏差同样值得关注", {
    x: 6.64,
    y: 5.78,
    w: 5.62,
    h: 0.26,
    fontSize: 10.8,
    color: C.slate,
  });

  addRule(slide, 0.72, 6.3, 11.86, C.hair, 0.8);

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.72,
    y: 6.5,
    w: 0.08,
    h: 0.56,
    fill: { color: C.yellow },
    line: { color: C.yellow, width: 0 },
  });
  addText(slide, "可以继续改", {
    x: 1.02,
    y: 6.47,
    w: 1.4,
    h: 0.3,
    fontSize: 14,
    bold: true,
  });
  addText(slide, "任务开始后新增的要求 · 保留已有成果", {
    x: 2.45,
    y: 6.5,
    w: 3.4,
    h: 0.28,
    fontSize: 11.5,
    color: C.slate,
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: 6.33,
    y: 6.5,
    w: 0.08,
    h: 0.56,
    fill: { color: C.red },
    line: { color: C.red, width: 0 },
  });
  addText(slide, "更值得重跑", {
    x: 6.63,
    y: 6.47,
    w: 1.65,
    h: 0.3,
    fontSize: 14,
    bold: true,
  });
  addText(slide, "本应在开始前说清的要求 · 回收至 Prompt 前部", {
    x: 8.31,
    y: 6.5,
    w: 4.18,
    h: 0.28,
    fontSize: 11.5,
    color: C.slate,
  });

  return slide;
}

slideCover();
slideOpeningQuestions();
slideThreePrompts();
slidePromptTemplate();
slideForgettingAndTurns();

pptx.writeFile({
  fileName: process.argv[2] || "Agent_使用入门_P1-P5_02-optics.pptx",
});
