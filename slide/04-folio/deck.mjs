import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RUNTIME_NODE_MODULES = process.env.RUNTIME_NODE_MODULES;

if (!RUNTIME_NODE_MODULES) {
  throw new Error("Set RUNTIME_NODE_MODULES to the Codex presentation runtime's node_modules directory.");
}

const resolveFromRuntime = createRequire(path.join(RUNTIME_NODE_MODULES, ".artifact-tool-resolver.cjs"));
const artifactToolEntry = resolveFromRuntime.resolve("@oai/artifact-tool");
const { Presentation, PresentationFile } = await import(pathToFileURL(artifactToolEntry).href);

const OUTPUT_PATH = process.env.OUTPUT_PATH
  ? path.resolve(process.env.OUTPUT_PATH)
  : path.join(HERE, "Agent使用入门_P1-P5_Folio.pptx");

const FONT = "Songti SC";
const COLORS = {
  paper: "#F4F7F6",
  paperBright: "#FBFCFB",
  surface: "#FFFFFF",
  mist: "#EAEFED",
  mistLight: "#F0F4F2",
  ink: "#111816",
  muted: "#58625E",
  faint: "#89928E",
  rule: "#C7CFCC",
  ruleLight: "#DDE3E0",
  yellow: "#F2C642",
  amber: "#E79A34",
  coral: "#DC5A3A",
  red: "#A62F2A",
  redSoft: "#F5E7E3",
};

const presentation = Presentation.create({
  slideSize: { width: 1280, height: 720 },
});

presentation.theme.colorScheme = {
  name: "Folio",
  themeColors: {
    accent1: COLORS.yellow,
    accent2: COLORS.amber,
    accent3: COLORS.coral,
    accent4: COLORS.red,
    accent5: COLORS.muted,
    accent6: COLORS.ink,
    bg1: COLORS.paper,
    bg2: COLORS.surface,
    tx1: COLORS.ink,
    tx2: COLORS.muted,
    dk1: COLORS.ink,
    dk2: COLORS.muted,
    lt1: COLORS.surface,
    lt2: COLORS.paper,
    hlink: COLORS.red,
    folHlink: COLORS.coral,
  },
};

function addText(
  slide,
  {
    name,
    text,
    left,
    top,
    width,
    height,
    size = 18,
    color = COLORS.ink,
    bold = false,
    align = "left",
    verticalAlignment = "top",
    lineSpacing = 0.95,
    autoFit = "none",
  },
) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    name,
    position: { left, top, width, height },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = text;
  shape.text.style = {
    typeface: FONT,
    fontSize: `${size}pt`,
    color,
    bold,
    alignment: align,
    verticalAlignment,
    lineSpacing,
    autoFit,
    wrap: "square",
    insets: 0,
  };
  return shape;
}

function addRect(
  slide,
  {
    name,
    left,
    top,
    width,
    height,
    fill = "none",
    line = { style: "solid", fill: "none", width: 0 },
    borderRadius = 0,
  },
) {
  return slide.shapes.add({
    geometry: "rect",
    name,
    position: { left, top, width, height },
    fill,
    line,
    borderRadius,
  });
}

function addRule(
  slide,
  {
    name,
    left,
    top,
    width,
    color = COLORS.rule,
    thickness = 1,
    vertical = false,
  },
) {
  return addRect(slide, {
    name,
    left,
    top,
    width: vertical ? thickness : width,
    height: vertical ? width : thickness,
    fill: color,
  });
}

function addAccentScale(slide, { name, left, top, length = 176, thickness = 6, vertical = false }) {
  const colors = [COLORS.yellow, COLORS.amber, COLORS.coral, COLORS.red];
  const weights = [0.32, 0.25, 0.23, 0.2];
  const gap = 3;
  const available = length - gap * (colors.length - 1);
  let cursor = vertical ? top : left;

  colors.forEach((color, index) => {
    const segmentLength = available * weights[index];
    addRect(slide, {
      name: `${name}-${index + 1}`,
      left: vertical ? left : cursor,
      top: vertical ? cursor : top,
      width: vertical ? thickness : segmentLength,
      height: vertical ? segmentLength : thickness,
      fill: color,
    });
    cursor += segmentLength + gap;
  });
}

function addArrow(
  slide,
  { name, left, top, width, height = 0, color = COLORS.muted, thickness = 1.5, doubleHeaded = false },
) {
  return slide.shapes.add({
    geometry: "connector",
    name,
    kind: "straight",
    position: { left, top, width, height },
    line: { style: "solid", fill: color, width: thickness },
    ...(doubleHeaded ? { head: { type: "triangle", width: "sm", length: "sm" } } : {}),
    tail: { type: "triangle", width: "sm", length: "sm" },
  });
}

function addNode(
  slide,
  {
    name,
    text,
    left,
    top,
    width,
    height = 46,
    fill = COLORS.surface,
    color = COLORS.ink,
    line = COLORS.rule,
    size = 15.5,
    bold = false,
  },
) {
  const node = addRect(slide, {
    name,
    left,
    top,
    width,
    height,
    fill,
    line: { style: "solid", fill: line, width: 1 },
    borderRadius: 8,
  });
  addText(slide, {
    name: `${name}-label`,
    text,
    left: left + 8,
    top: top + 6,
    width: width - 16,
    height: height - 12,
    size,
    color,
    bold,
    align: "center",
    verticalAlignment: "middle",
    lineSpacing: 0.9,
  });
  return node;
}

function addSlide(name) {
  const slide = presentation.slides.add();
  slide.background.fill = COLORS.paper;
  slide.name = name;
  return slide;
}

function buildCover() {
  const slide = addSlide("01 Cover");

  addAccentScale(slide, {
    name: "cover-accent-scale",
    left: 72,
    top: 520,
    length: 218,
    thickness: 8,
  });

  addText(slide, {
    name: "Title",
    text: "Agent 使用入门",
    left: 72,
    top: 248,
    width: 1050,
    height: 124,
    size: 70,
    color: COLORS.ink,
    bold: true,
    verticalAlignment: "middle",
    lineSpacing: 0.92,
  });
}

function buildOpening() {
  const slide = addSlide("02 History Questions Answers");

  addAccentScale(slide, {
    name: "opening-accent-scale",
    left: 1040,
    top: 52,
    length: 168,
    thickness: 5,
  });

  addText(slide, {
    name: "Title",
    text: "从网页 AI 到桌面 Harness",
    left: 72,
    top: 48,
    width: 780,
    height: 62,
    size: 30,
    bold: true,
  });

  addText(slide, {
    name: "history-period",
    text: "2022 年底至 2023 年初",
    left: 72,
    top: 112,
    width: 300,
    height: 30,
    size: 15.5,
    color: COLORS.faint,
  });
  addText(slide, {
    name: "history-web",
    text: "网页端与手机端，一问一答",
    left: 72,
    top: 140,
    width: 390,
    height: 42,
    size: 21,
    bold: true,
  });
  addText(slide, {
    name: "history-products",
    text: "ChatGPT，Cherry Studio，OpenWebUI",
    left: 72,
    top: 180,
    width: 400,
    height: 26,
    size: 15,
    color: COLORS.muted,
  });

  addArrow(slide, {
    name: "history-to-now",
    left: 505,
    top: 166,
    width: 48,
    color: COLORS.red,
    thickness: 2,
  });

  addText(slide, {
    name: "history-now-label",
    text: "现在",
    left: 582,
    top: 112,
    width: 110,
    height: 28,
    size: 15.5,
    color: COLORS.red,
    bold: true,
  });
  addText(slide, {
    name: "history-desktop",
    text: "桌面端 Harness",
    left: 582,
    top: 140,
    width: 330,
    height: 42,
    size: 21,
    bold: true,
  });
  addText(slide, {
    name: "history-desktop-examples",
    text: "Claude Code，Codex，WorkBuddy，DeepSeek Harness",
    left: 582,
    top: 180,
    width: 520,
    height: 26,
    size: 15,
    color: COLORS.muted,
  });

  addRule(slide, {
    name: "opening-rule",
    left: 72,
    top: 225,
    width: 1136,
    color: COLORS.rule,
    thickness: 1,
  });

  addText(slide, {
    name: "question-one",
    text: "桌面端 AI 多了什么功能？",
    left: 72,
    top: 254,
    width: 500,
    height: 54,
    size: 29,
    bold: true,
  });
  addText(slide, {
    name: "question-one-followup",
    text: "有什么用？",
    left: 72,
    top: 306,
    width: 360,
    height: 36,
    size: 21,
    color: COLORS.muted,
  });

  addText(slide, {
    name: "answer-shared-environment",
    text: "共享工作环境",
    left: 72,
    top: 368,
    width: 250,
    height: 42,
    size: 23,
    color: COLORS.red,
    bold: true,
  });
  addText(slide, {
    name: "answer-shared-environment-detail",
    text: "直接使用文件、材料与已有环境",
    left: 72,
    top: 405,
    width: 245,
    height: 56,
    size: 17,
    color: COLORS.muted,
  });

  addText(slide, {
    name: "answer-customization",
    text: "可定制性",
    left: 338,
    top: 368,
    width: 220,
    height: 42,
    size: 23,
    color: COLORS.amber,
    bold: true,
  });
  addText(slide, {
    name: "answer-customization-detail",
    text: "开发者提示词\nSkill\n工具",
    left: 338,
    top: 405,
    width: 210,
    height: 86,
    size: 17,
    color: COLORS.muted,
    lineSpacing: 1.05,
  });

  addRule(slide, {
    name: "center-rule",
    left: 612,
    top: 254,
    width: 1,
    color: COLORS.rule,
  }).position = { left: 612, top: 254, width: 1, height: 380 };

  addText(slide, {
    name: "question-two",
    text: "怎样利用这些功能，\n提高效率、保证质量？",
    left: 650,
    top: 254,
    width: 548,
    height: 96,
    size: 29,
    bold: true,
    lineSpacing: 1.0,
  });
  addText(slide, {
    name: "question-two-prompt",
    text: "Prompt Engineering",
    left: 650,
    top: 384,
    width: 170,
    height: 54,
    size: 18.5,
    color: COLORS.yellow,
    bold: true,
  });
  addText(slide, {
    name: "question-two-prompt-detail",
    text: "怎样把任务说清楚",
    left: 650,
    top: 438,
    width: 166,
    height: 54,
    size: 17,
    color: COLORS.muted,
  });

  addText(slide, {
    name: "question-two-context",
    text: "Context\nEngineering",
    left: 840,
    top: 384,
    width: 170,
    height: 54,
    size: 18.5,
    color: COLORS.coral,
    bold: true,
    lineSpacing: 0.95,
  });
  addText(slide, {
    name: "question-two-context-detail",
    text: "让哪些信息在场",
    left: 840,
    top: 438,
    width: 166,
    height: 54,
    size: 17,
    color: COLORS.muted,
  });

  addText(slide, {
    name: "question-two-harness",
    text: "Harness\nEngineering",
    left: 1030,
    top: 384,
    width: 168,
    height: 54,
    size: 18.5,
    color: COLORS.red,
    bold: true,
    lineSpacing: 0.95,
  });
  addText(slide, {
    name: "question-two-harness-detail",
    text: "怎样组织并执行",
    left: 1030,
    top: 438,
    width: 168,
    height: 54,
    size: 17,
    color: COLORS.muted,
  });
}

function buildPromptChats() {
  const slide = addSlide("03 Three Prompts");

  addAccentScale(slide, {
    name: "chats-accent-scale",
    left: 72,
    top: 48,
    length: 148,
    thickness: 5,
  });

  addText(slide, {
    name: "Title",
    text: "同一项任务，三种 Prompt",
    left: 72,
    top: 76,
    width: 880,
    height: 62,
    size: 36,
    bold: true,
  });
  addText(slide, {
    name: "task-criteria",
    text: "同一份原始材料，同一项 HTML Slide 任务",
    left: 72,
    top: 137,
    width: 800,
    height: 34,
    size: 17,
    color: COLORS.muted,
  });

  const cards = [
    {
      name: "simple-wish",
      title: "一句话许愿",
      accent: COLORS.yellow,
      prompt: "模仿 XXXX 的风格，根据 XXX 的内容，给我做一个 HTML Slide",
      response: "大肥鱼疑惑表情包\n素材待补",
    },
    {
      name: "natural-paragraph",
      title: "自然段堆需求",
      accent: COLORS.amber,
      prompt: "把想到的要求直接写成一段\n自然段 Prompt 待补",
      response: "已深度思考 30s",
    },
    {
      name: "structured-template",
      title: "按模板整理",
      accent: COLORS.red,
      prompt: "按模板分区整理\n结构化 Prompt 待补",
      response: "已深度思考 30s",
    },
  ];

  cards.forEach((card, index) => {
    const left = 72 + index * 384;
    const width = 368;

    addRect(slide, {
      name: `${card.name}-surface`,
      left,
      top: 184,
      width,
      height: 466,
      fill: COLORS.surface,
      line: { style: "solid", fill: COLORS.rule, width: 1 },
      borderRadius: 10,
    });
    addRect(slide, {
      name: `${card.name}-accent`,
      left: left + 1,
      top: 184,
      width: width - 2,
      height: 6,
      fill: card.accent,
    });
    addText(slide, {
      name: `${card.name}-title`,
      text: card.title,
      left: left + 22,
      top: 211,
      width: width - 44,
      height: 42,
      size: 22,
      bold: true,
    });
    addText(slide, {
      name: `${card.name}-user-label`,
      text: "用户",
      left: left + 24,
      top: 267,
      width: 70,
      height: 26,
      size: 14,
      color: COLORS.faint,
      bold: true,
    });

    const bubble = addRect(slide, {
      name: `${card.name}-user-bubble`,
      left: left + 22,
      top: 296,
      width: width - 44,
      height: 160,
      fill: COLORS.ink,
      line: { style: "solid", fill: COLORS.ink, width: 1 },
      borderRadius: 12,
    });
    bubble.text = card.prompt;
    bubble.text.style = {
      typeface: FONT,
      fontSize: `${index === 0 ? 19 : 18}pt`,
      color: COLORS.surface,
      bold: index === 0,
      alignment: "left",
      verticalAlignment: "top",
      lineSpacing: 1.0,
      autoFit: "shrinkText",
      wrap: "square",
      insets: { left: 18, right: 18, top: 17, bottom: 17 },
    };

    addText(slide, {
      name: `${card.name}-model-label`,
      text: "模型",
      left: left + 24,
      top: 477,
      width: 70,
      height: 26,
      size: 14,
      color: COLORS.faint,
      bold: true,
    });
    addRect(slide, {
      name: `${card.name}-model-bubble`,
      left: left + 22,
      top: 506,
      width: width - 44,
      height: 112,
      fill: COLORS.mistLight,
      line: { style: "solid", fill: COLORS.ruleLight, width: 1 },
      borderRadius: 12,
    });
    addText(slide, {
      name: `${card.name}-model-text`,
      text: card.response,
      left: left + 40,
      top: 527,
      width: width - 80,
      height: 68,
      size: 18,
      color: index === 0 ? COLORS.red : COLORS.muted,
      bold: index === 0,
      verticalAlignment: "middle",
      align: "center",
      lineSpacing: 1.0,
    });
  });
}

function buildPromptPractice() {
  const slide = addSlide("04 Prompt Practice");

  addAccentScale(slide, {
    name: "practice-accent-scale",
    left: 1027,
    top: 53,
    length: 181,
    thickness: 5,
  });

  addText(slide, {
    name: "Title",
    text: "Prompt 的良好实践",
    left: 72,
    top: 54,
    width: 760,
    height: 66,
    size: 42,
    bold: true,
  });
  addText(slide, {
    name: "practice-subtitle",
    text: "主流模型厂商的共通建议，归纳后形成可复用模板",
    left: 72,
    top: 124,
    width: 920,
    height: 38,
    size: 18,
    color: COLORS.muted,
  });

  addRect(slide, {
    name: "template-canvas",
    left: 72,
    top: 194,
    width: 816,
    height: 446,
    fill: COLORS.paperBright,
    line: { style: "solid", fill: COLORS.rule, width: 1 },
  });
  addRect(slide, {
    name: "template-placeholder-frame",
    left: 112,
    top: 246,
    width: 736,
    height: 342,
    fill: "none",
    line: { style: "dashed", fill: COLORS.rule, width: 1.2 },
  });
  addText(slide, {
    name: "template-placeholder",
    text: "模板正文待补",
    left: 146,
    top: 382,
    width: 668,
    height: 66,
    size: 27,
    color: COLORS.red,
    bold: true,
    align: "center",
    verticalAlignment: "middle",
  });

  addRule(slide, {
    name: "annotation-rule",
    left: 928,
    top: 194,
    width: 4,
    color: COLORS.red,
    thickness: 4,
    vertical: true,
  }).position = { left: 928, top: 194, width: 4, height: 214 };

  addText(slide, {
    name: "annotation-title",
    text: "说明待补",
    left: 962,
    top: 194,
    width: 246,
    height: 46,
    size: 25,
    color: COLORS.red,
    bold: true,
  });
  addText(slide, {
    name: "annotation-one",
    text: "各部分分别交代什么",
    left: 962,
    top: 276,
    width: 246,
    height: 74,
    size: 18,
    color: COLORS.ink,
    bold: true,
  });
  addRule(slide, {
    name: "annotation-divider",
    left: 962,
    top: 368,
    width: 246,
    color: COLORS.rule,
    thickness: 1,
  });
  addText(slide, {
    name: "annotation-two",
    text: "第三种 Prompt 如何对应模板",
    left: 962,
    top: 402,
    width: 246,
    height: 94,
    size: 18,
    color: COLORS.ink,
    bold: true,
  });
}

function buildRetryDecision() {
  const slide = addSlide("05 Retry Decision");

  addAccentScale(slide, {
    name: "decision-accent-scale",
    left: 24,
    top: 54,
    length: 214,
    thickness: 5,
    vertical: true,
  });

  addText(slide, {
    name: "Title",
    text: "接着改，还是重跑？",
    left: 72,
    top: 56,
    width: 460,
    height: 70,
    size: 40,
    bold: true,
  });
  addText(slide, {
    name: "decision-premise",
    text: "按要求性质决定",
    left: 72,
    top: 132,
    width: 410,
    height: 34,
    size: 18,
    color: COLORS.muted,
  });

  addRule(slide, {
    name: "decision-accent-one",
    left: 72,
    top: 210,
    width: 4,
    color: COLORS.red,
    thickness: 4,
    vertical: true,
  }).position = { left: 72, top: 210, width: 4, height: 105 };
  addText(slide, {
    name: "decision-existing-requirement",
    text: "原本就应说清楚的要求",
    left: 98,
    top: 208,
    width: 398,
    height: 44,
    size: 25,
    color: COLORS.red,
    bold: true,
  });
  addText(slide, {
    name: "decision-existing-requirement-detail",
    text: "整理回原始 Prompt，重新跑",
    left: 98,
    top: 254,
    width: 398,
    height: 40,
    size: 17.5,
    color: COLORS.ink,
  });

  addRule(slide, {
    name: "decision-mid-rule",
    left: 72,
    top: 350,
    width: 430,
    color: COLORS.rule,
    thickness: 1,
  });

  addRule(slide, {
    name: "decision-accent-two",
    left: 72,
    top: 382,
    width: 4,
    color: COLORS.amber,
    thickness: 4,
    vertical: true,
  }).position = { left: 72, top: 382, width: 4, height: 105 };
  addText(slide, {
    name: "decision-new-requirement",
    text: "任务开始后才出现的新需求",
    left: 98,
    top: 380,
    width: 398,
    height: 44,
    size: 22.5,
    color: COLORS.amber,
    bold: true,
  });
  addText(slide, {
    name: "decision-new-requirement-detail",
    text: "可以在当前对话追加",
    left: 98,
    top: 426,
    width: 398,
    height: 40,
    size: 17.5,
    color: COLORS.ink,
  });

  addRule(slide, {
    name: "decision-bottom-rule",
    left: 72,
    top: 524,
    width: 430,
    color: COLORS.rule,
    thickness: 1,
  });
  addText(slide, {
    name: "decision-context-tradeoff",
    text: "上下文规模与返工成本\n也需要权衡",
    left: 98,
    top: 554,
    width: 380,
    height: 72,
    size: 17.5,
    color: COLORS.muted,
    lineSpacing: 1.05,
  });

  addRect(slide, {
    name: "lost-in-the-middle-placeholder",
    left: 552,
    top: 88,
    width: 656,
    height: 270,
    fill: COLORS.mistLight,
    line: { style: "dashed", fill: COLORS.rule, width: 1.2 },
  });
  addText(slide, {
    name: "lost-in-the-middle-title",
    text: "Lost in the Middle",
    left: 596,
    top: 162,
    width: 568,
    height: 52,
    size: 25,
    color: COLORS.ink,
    bold: true,
    align: "center",
  });
  addText(slide, {
    name: "lost-in-the-middle-placeholder-copy",
    text: "原始实验图待选",
    left: 596,
    top: 216,
    width: 568,
    height: 34,
    size: 17,
    color: COLORS.red,
    align: "center",
  });

  addText(slide, {
    name: "ordinary-multiturn-heading",
    text: "普通多轮",
    left: 552,
    top: 395,
    width: 96,
    height: 34,
    size: 18,
    color: COLORS.muted,
    bold: true,
  });

  const ordinaryNodes = [
    { name: "ordinary-message-a", text: "消息 A", left: 660 },
    { name: "ordinary-reply-a", text: "回复 A", left: 784 },
    { name: "ordinary-message-b", text: "消息 B", left: 908 },
    { name: "ordinary-reply-b", text: "回复 B", left: 1032 },
  ];
  ordinaryNodes.forEach((node) => {
    addNode(slide, {
      name: node.name,
      text: node.text,
      left: node.left,
      top: 432,
      width: 112,
      height: 46,
      fill: COLORS.surface,
      line: COLORS.rule,
      size: 15.5,
    });
  });
  addArrow(slide, { name: "ordinary-arrow-a", left: 772, top: 455, width: 12, color: COLORS.faint });
  addArrow(slide, { name: "ordinary-arrow-b", left: 896, top: 455, width: 12, color: COLORS.faint });
  addArrow(slide, { name: "ordinary-arrow-c", left: 1020, top: 455, width: 12, color: COLORS.faint });

  addText(slide, {
    name: "harness-multiturn-heading",
    text: "Harness 多轮调用",
    left: 552,
    top: 507,
    width: 170,
    height: 34,
    size: 18,
    color: COLORS.red,
    bold: true,
  });

  addNode(slide, {
    name: "harness-one-message",
    text: "一条消息",
    left: 660,
    top: 552,
    width: 112,
    height: 52,
    fill: COLORS.ink,
    color: COLORS.surface,
    line: COLORS.ink,
    size: 15.5,
  });
  addArrow(slide, { name: "harness-message-to-model", left: 772, top: 578, width: 28, color: COLORS.faint });

  addRect(slide, {
    name: "harness-loop-surface",
    left: 800,
    top: 536,
    width: 270,
    height: 92,
    fill: COLORS.redSoft,
    line: { style: "solid", fill: COLORS.ruleLight, width: 1 },
    borderRadius: 10,
  });
  addText(slide, {
    name: "harness-loop-label",
    text: "内部调用",
    left: 818,
    top: 546,
    width: 234,
    height: 24,
    size: 14,
    color: COLORS.red,
    bold: true,
    align: "center",
  });
  addNode(slide, {
    name: "harness-model-node",
    text: "模型",
    left: 818,
    top: 573,
    width: 88,
    height: 40,
    fill: COLORS.surface,
    line: COLORS.rule,
    size: 15.5,
  });
  addNode(slide, {
    name: "harness-tool-node",
    text: "工具",
    left: 964,
    top: 573,
    width: 88,
    height: 40,
    fill: COLORS.surface,
    line: COLORS.rule,
    size: 15.5,
  });
  addArrow(slide, {
    name: "harness-model-tool-loop",
    left: 906,
    top: 584,
    width: 58,
    color: COLORS.red,
    doubleHeaded: true,
  });

  addArrow(slide, { name: "harness-loop-to-reply", left: 1070, top: 578, width: 20, color: COLORS.faint });
  addNode(slide, {
    name: "harness-reply",
    text: "回复",
    left: 1090,
    top: 552,
    width: 118,
    height: 52,
    fill: COLORS.surface,
    line: COLORS.rule,
    size: 15.5,
  });
  addText(slide, {
    name: "harness-multiturn-note",
    text: "一次用户消息，Harness 内可能发生多次模型与工具往返",
    left: 552,
    top: 646,
    width: 656,
    height: 30,
    size: 15.5,
    color: COLORS.muted,
  });
}

buildCover();
buildOpening();
buildPromptChats();
buildPromptPractice();
buildRetryDecision();

if (presentation.slides.items.length !== 5) {
  throw new Error(`Expected 5 slides, received ${presentation.slides.items.length}.`);
}

await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
const deck = await PresentationFile.exportPptx(presentation);
await deck.save(OUTPUT_PATH);
await fs.rm(`${OUTPUT_PATH}.inspect.ndjson`, { force: true });

console.log(OUTPUT_PATH);
