import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const runtimeNodeModules = process.env.RUNTIME_NODE_MODULES;

if (!runtimeNodeModules) {
  throw new Error("Set RUNTIME_NODE_MODULES to the external Artifact Tool node_modules directory.");
}

const artifactToolEntry = path.join(
  runtimeNodeModules,
  "@oai",
  "artifact-tool",
  "dist",
  "artifact_tool.mjs",
);
const { Presentation, PresentationFile } = await import(
  pathToFileURL(artifactToolEntry).href
);

const FONT = "Hiragino Sans GB";
const W = 1280;
const H = 720;

const C = {
  paper: "#F6F7F4",
  white: "#FFFFFF",
  ink: "#191B1B",
  muted: "#626865",
  line: "#D9DDD8",
  grid: "#E8EAE6",
  soft: "#EEF0EC",
  softRed: "#FBE4DE",
  softYellow: "#FFF0B8",
  red: "#D9412B",
  redDark: "#A62B1C",
  yellow: "#F4B400",
};

const presentation = Presentation.create({
  slideSize: { width: W, height: H },
});

function addText(slide, name, value, position, options = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    name,
    position,
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = value;
  shape.text.style = {
    typeface: FONT,
    fontSize: options.fontSize ?? "17pt",
    color: options.color ?? C.ink,
    bold: options.bold ?? false,
    italic: options.italic ?? false,
    alignment: options.alignment ?? "left",
    verticalAlignment: options.verticalAlignment ?? "top",
    lineSpacing: options.lineSpacing ?? 0.95,
    insets: options.insets ?? 0,
    wrap: "square",
    autoFit: "none",
  };
  return shape;
}

function addRule(slide, name, position, options = {}) {
  return slide.shapes.add({
    geometry: "line",
    name,
    position,
    fill: "none",
    line: {
      style: options.style ?? "solid",
      fill: options.color ?? C.line,
      width: options.width ?? 1,
    },
  });
}

function addBox(slide, name, position, options = {}) {
  return slide.shapes.add({
    geometry: options.geometry ?? "rect",
    name,
    position,
    fill: options.fill ?? C.white,
    line: {
      style: options.lineStyle ?? "solid",
      fill: options.lineColor ?? C.line,
      width: options.lineWidth ?? 1,
    },
    borderRadius: options.radius,
  });
}

function addArrow(slide, name, position, options = {}) {
  return slide.shapes.add({
    geometry: "connector",
    kind: "straight",
    name,
    position,
    line: {
      style: options.style ?? "solid",
      fill: options.color ?? C.muted,
      width: options.width ?? 2,
    },
    tail: {
      type: "triangle",
      width: options.headWidth ?? "sm",
      length: options.headLength ?? "sm",
    },
    cap: "flat",
  });
}

function addPageBase(slide) {
  slide.background.fill = C.paper;
  addBox(slide, "Left red rule", {
    left: 0,
    top: 0,
    width: 12,
    height: H,
  }, {
    fill: C.red,
    lineColor: C.red,
    lineWidth: 0,
  });
  addRule(slide, "Top grid line", {
    left: 72,
    top: 38,
    width: 1136,
    height: 0,
  }, {
    color: C.grid,
    width: 1,
  });
}

function addBodyTitle(slide, title) {
  addText(slide, "Title", title, {
    left: 72,
    top: 64,
    width: 1080,
    height: 62,
  }, {
    fontSize: "31pt",
    bold: true,
    lineSpacing: 0.9,
  });
  addBox(slide, "Title accent", {
    left: 72,
    top: 130,
    width: 64,
    height: 6,
  }, {
    fill: C.red,
    lineColor: C.red,
    lineWidth: 0,
  });
}

function addNumber(slide, value, left, top, color = C.red) {
  addText(slide, `Keypoint number ${value}`, value, {
    left,
    top,
    width: 76,
    height: 58,
  }, {
    fontSize: "34pt",
    bold: true,
    color,
    lineSpacing: 0.8,
  });
}

function addMiniKeypoint(slide, name, text, position, options = {}) {
  addBox(slide, `${name} marker`, {
    left: position.left,
    top: position.top + 8,
    width: 14,
    height: 4,
  }, {
    fill: options.color ?? C.red,
    lineColor: options.color ?? C.red,
    lineWidth: 0,
  });
  addText(slide, name, text, {
    left: position.left + 26,
    top: position.top,
    width: position.width - 26,
    height: position.height,
  }, {
    fontSize: options.fontSize ?? "15pt",
    color: options.textColor ?? C.ink,
    bold: options.bold ?? false,
    lineSpacing: options.lineSpacing ?? 0.95,
  });
}

{
  const slide = presentation.slides.add();
  slide.background.fill = C.paper;

  for (const x of [840, 920, 1000, 1080, 1160]) {
    addRule(slide, `Cover vertical grid ${x}`, {
      left: x,
      top: 0,
      width: 0,
      height: H,
    }, {
      color: C.grid,
      width: 1,
    });
  }

  addBox(slide, "Cover yellow column", {
    left: 1160,
    top: 0,
    width: 34,
    height: H,
  }, {
    fill: C.yellow,
    lineColor: C.yellow,
    lineWidth: 0,
  });
  addBox(slide, "Cover red column", {
    left: 1222,
    top: 0,
    width: 58,
    height: H,
  }, {
    fill: C.red,
    lineColor: C.red,
    lineWidth: 0,
  });

  const coverTitle = slide.shapes.add({
    geometry: "textbox",
    name: "Title",
    position: {
      left: 92,
      top: 184,
      width: 760,
      height: 250,
    },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  coverTitle.text.set([
    [{ run: "Agent", style: { color: C.red, bold: true } }],
    [{ run: "使用入门", style: { color: C.ink, bold: true } }],
  ]);
  coverTitle.text.style = {
    typeface: FONT,
    fontSize: "66pt",
    alignment: "left",
    verticalAlignment: "top",
    lineSpacing: 0.82,
    insets: 0,
    wrap: "square",
    autoFit: "none",
  };

  addRule(slide, "Cover baseline", {
    left: 92,
    top: 470,
    width: 720,
    height: 0,
  }, {
    color: C.ink,
    width: 2,
  });
  addBox(slide, "Cover baseline yellow", {
    left: 92,
    top: 467,
    width: 188,
    height: 8,
  }, {
    fill: C.yellow,
    lineColor: C.yellow,
    lineWidth: 0,
  });
  addBox(slide, "Cover baseline red", {
    left: 280,
    top: 467,
    width: 88,
    height: 8,
  }, {
    fill: C.red,
    lineColor: C.red,
    lineWidth: 0,
  });
}

{
  const slide = presentation.slides.add();
  addPageBase(slide);
  addBodyTitle(slide, "从网页 AI 到桌面 Harness");

  addRule(slide, "Opening split", {
    left: 500,
    top: 160,
    width: 0,
    height: 492,
  }, {
    color: C.line,
    width: 1,
  });

  addText(slide, "History start date", "2022 年底至 2023 年初", {
    left: 72,
    top: 176,
    width: 350,
    height: 48,
  }, {
    fontSize: "15pt",
    bold: true,
    color: C.muted,
  });
  addText(slide, "History start", "网页 / 手机问答\n一问一答", {
    left: 72,
    top: 232,
    width: 350,
    height: 98,
  }, {
    fontSize: "24pt",
    bold: true,
    lineSpacing: 0.95,
  });

  addRule(slide, "History rail", {
    left: 90,
    top: 344,
    width: 0,
    height: 102,
  }, {
    color: C.yellow,
    width: 6,
  });
  addBox(slide, "History start node", {
    left: 83,
    top: 338,
    width: 20,
    height: 20,
  }, {
    fill: C.yellow,
    lineColor: C.yellow,
    lineWidth: 0,
  });
  addBox(slide, "History end node", {
    left: 83,
    top: 440,
    width: 20,
    height: 20,
  }, {
    fill: C.red,
    lineColor: C.red,
    lineWidth: 0,
  });

  addText(slide, "History end date", "近半年", {
    left: 130,
    top: 392,
    width: 310,
    height: 36,
  }, {
    fontSize: "15pt",
    bold: true,
    color: C.muted,
  });
  addText(slide, "History end", "桌面端 Harness", {
    left: 130,
    top: 432,
    width: 326,
    height: 50,
  }, {
    fontSize: "26pt",
    bold: true,
    color: C.red,
  });
  addText(slide, "History products", "Claude Code、Codex、WorkBuddy、\nDeepSeek Harness", {
    left: 130,
    top: 488,
    width: 326,
    height: 92,
  }, {
    fontSize: "13pt",
    color: C.muted,
    lineSpacing: 1.1,
  });
  addText(slide, "History keypoint", "从获得答案，到在工作环境中完成任务", {
    left: 72,
    top: 596,
    width: 382,
    height: 56,
  }, {
    fontSize: "15pt",
    bold: true,
  });

  addNumber(slide, "01", 550, 166);
  addText(slide, "Question 1", "桌面端 AI 多了什么功能？\n有什么用？", {
    left: 630,
    top: 164,
    width: 560,
    height: 100,
  }, {
    fontSize: "27pt",
    bold: true,
    lineSpacing: 0.96,
  });

  addMiniKeypoint(slide, "Answer shared environment", "共享工作环境", {
    left: 630,
    top: 280,
    width: 250,
    height: 40,
  }, {
    color: C.yellow,
    fontSize: "18pt",
    bold: true,
  });
  addText(slide, "Shared environment detail", "访问现有文件与目录\n在已有材料上持续工作", {
    left: 656,
    top: 322,
    width: 236,
    height: 82,
  }, {
    fontSize: "14pt",
    color: C.muted,
    lineSpacing: 1.08,
  });

  addMiniKeypoint(slide, "Answer customization", "可定制性", {
    left: 940,
    top: 280,
    width: 215,
    height: 40,
  }, {
    color: C.red,
    fontSize: "18pt",
    bold: true,
  });
  addText(slide, "Customization detail", "插件与项目配置\n提示词、Skill 与工具", {
    left: 966,
    top: 322,
    width: 220,
    height: 82,
  }, {
    fontSize: "14pt",
    color: C.muted,
    lineSpacing: 1.08,
  });

  addRule(slide, "Question divider", {
    left: 550,
    top: 440,
    width: 658,
    height: 0,
  }, {
    color: C.line,
    width: 1,
  });

  addNumber(slide, "02", 550, 466);
  addText(slide, "Question 2", "怎么利用这些功能，提高效率、保证质量？", {
    left: 630,
    top: 466,
    width: 575,
    height: 66,
  }, {
    fontSize: "25pt",
    bold: true,
    lineSpacing: 0.94,
  });

  const paths = [
    { left: 630, label: "Prompt\nEngineering", detail: "怎么交代", color: C.yellow },
    { left: 842, label: "Context\nEngineering", detail: "给哪些信息", color: C.red },
    { left: 1054, label: "Harness\nEngineering", detail: "怎么组织与执行", color: C.redDark },
  ];
  for (const item of paths) {
    addBox(slide, `${item.label} marker`, {
      left: item.left,
      top: 553,
      width: 36,
      height: 6,
    }, {
      fill: item.color,
      lineColor: item.color,
      lineWidth: 0,
    });
    addText(slide, item.label, item.label, {
      left: item.left,
      top: 568,
      width: 185,
      height: 62,
    }, {
      fontSize: "16pt",
      bold: true,
      lineSpacing: 0.9,
    });
    addText(slide, `${item.label} detail`, item.detail, {
      left: item.left,
      top: 638,
      width: 185,
      height: 28,
    }, {
      fontSize: "13pt",
      color: C.muted,
    });
  }
}

{
  const slide = presentation.slides.add();
  addPageBase(slide);
  addBodyTitle(slide, "同一项 HTML Slide 任务，三种 Prompt");

  addText(slide, "Experiment control", "同一任务。同一材料。只改变 Prompt。", {
    left: 72,
    top: 142,
    width: 760,
    height: 36,
  }, {
    fontSize: "14pt",
    bold: true,
    color: C.muted,
  });

  const chats = [
    {
      left: 72,
      width: 352,
      number: "01",
      heading: "一句话许愿",
      prompt: "模仿 XXXX 的风格，\n根据 XXX 的内容，\n给我做一个 HTML Slide",
      promptSize: "18pt",
      response: "大肥鱼疑惑表情包",
      responseDetail: "表情包待补",
      accent: C.yellow,
      responseFill: C.softYellow,
    },
    {
      left: 456,
      width: 352,
      number: "02",
      heading: "自然段堆需求",
      prompt: "[待补]\n具体需求与约束",
      promptSize: "20pt",
      response: "已深度思考 30s",
      responseDetail: "Prompt 正文待补",
      accent: C.red,
      responseFill: C.softRed,
    },
    {
      left: 840,
      width: 368,
      number: "03",
      heading: "结构化 Prompt",
      prompt: "[待补]\n按模板整理后的\n完整 Prompt",
      promptSize: "20pt",
      response: "已深度思考 30s",
      responseDetail: "Prompt 正文待补",
      accent: C.redDark,
      responseFill: C.softRed,
    },
  ];

  for (const chat of chats) {
    addBox(slide, `${chat.heading} accent`, {
      left: chat.left,
      top: 198,
      width: 44,
      height: 7,
    }, {
      fill: chat.accent,
      lineColor: chat.accent,
      lineWidth: 0,
    });
    addText(slide, `${chat.heading} number`, chat.number, {
      left: chat.left,
      top: 216,
      width: 58,
      height: 42,
    }, {
      fontSize: "24pt",
      bold: true,
      color: chat.accent,
    });
    addText(slide, `${chat.heading} title`, chat.heading, {
      left: chat.left + 58,
      top: 218,
      width: chat.width - 58,
      height: 42,
    }, {
      fontSize: "18pt",
      bold: true,
    });

    addBox(slide, `${chat.heading} user bubble`, {
      left: chat.left,
      top: 280,
      width: chat.width,
      height: 180,
    }, {
      fill: C.white,
      lineColor: C.line,
      lineWidth: 1,
      radius: 18,
    });
    addText(slide, `${chat.heading} prompt`, chat.prompt, {
      left: chat.left + 24,
      top: 304,
      width: chat.width - 48,
      height: 126,
    }, {
      fontSize: chat.promptSize,
      bold: chat.number === "01",
      lineSpacing: 1.06,
    });
    addText(slide, `${chat.heading} role`, "用户", {
      left: chat.left + 24,
      top: 428,
      width: chat.width - 48,
      height: 22,
    }, {
      fontSize: "11pt",
      bold: true,
      color: C.muted,
    });

    addRule(slide, `${chat.heading} flow`, {
      left: chat.left + 24,
      top: 476,
      width: 0,
      height: 34,
    }, {
      color: C.line,
      width: 2,
    });

    addBox(slide, `${chat.heading} response bubble`, {
      left: chat.left,
      top: 520,
      width: chat.width,
      height: 112,
    }, {
      fill: chat.responseFill,
      lineColor: chat.responseFill,
      lineWidth: 0,
      radius: 18,
    });
    addText(slide, `${chat.heading} response`, chat.response, {
      left: chat.left + 24,
      top: 544,
      width: chat.width - 48,
      height: 40,
    }, {
      fontSize: "17pt",
      bold: true,
    });
    addText(slide, `${chat.heading} response detail`, chat.responseDetail, {
      left: chat.left + 24,
      top: 590,
      width: chat.width - 48,
      height: 24,
    }, {
      fontSize: "12pt",
      color: C.muted,
    });
  }
}

{
  const slide = presentation.slides.add();
  addPageBase(slide);
  addBodyTitle(slide, "结构化 Prompt 模板");

  addBox(slide, "Template placeholder", {
    left: 72,
    top: 170,
    width: 760,
    height: 470,
  }, {
    fill: C.soft,
    lineColor: C.line,
    lineWidth: 2,
    lineStyle: "dashed",
    radius: 20,
  });
  addText(slide, "Template placeholder text", "模板待补", {
    left: 112,
    top: 378,
    width: 680,
    height: 58,
  }, {
    fontSize: "30pt",
    bold: true,
    color: C.muted,
    alignment: "center",
    verticalAlignment: "middle",
  });

  addBox(slide, "Explanation top accent", {
    left: 884,
    top: 170,
    width: 324,
    height: 10,
  }, {
    fill: C.yellow,
    lineColor: C.yellow,
    lineWidth: 0,
  });

  const pending = [
    { top: 196, text: "来源待补" },
    { top: 344, text: "各部分说明待补" },
    { top: 492, text: "与第三种 Prompt 的\n对应关系待补" },
  ];
  for (let i = 0; i < pending.length; i++) {
    const item = pending[i];
    addText(slide, `Pending explanation ${i + 1}`, item.text, {
      left: 884,
      top: item.top,
      width: 300,
      height: 104,
    }, {
      fontSize: i === 2 ? "18pt" : "20pt",
      bold: true,
      lineSpacing: 0.96,
    });
    if (i < pending.length - 1) {
      addRule(slide, `Pending divider ${i + 1}`, {
        left: 884,
        top: item.top + 132,
        width: 300,
        height: 0,
      }, {
        color: C.line,
        width: 1,
      });
    }
  }
}

{
  const slide = presentation.slides.add();
  addPageBase(slide);
  addBodyTitle(slide, "接着改，还是重新跑？");

  addText(slide, "Lost in the Middle label", "Lost in the Middle", {
    left: 72,
    top: 164,
    width: 470,
    height: 42,
  }, {
    fontSize: "18pt",
    bold: true,
    color: C.red,
  });
  addText(slide, "Lost in the Middle detail", "原论文实验图或整理曲线待选", {
    left: 72,
    top: 204,
    width: 470,
    height: 32,
  }, {
    fontSize: "13pt",
    color: C.muted,
  });

  addBox(slide, "Lost in the Middle figure placeholder", {
    left: 72,
    top: 252,
    width: 470,
    height: 318,
  }, {
    fill: C.white,
    lineColor: C.line,
    lineWidth: 2,
    lineStyle: "dashed",
    radius: 14,
  });
  addRule(slide, "Figure baseline", {
    left: 112,
    top: 512,
    width: 390,
    height: 0,
  }, {
    color: C.line,
    width: 2,
  });
  addRule(slide, "Figure y axis", {
    left: 112,
    top: 304,
    width: 0,
    height: 208,
  }, {
    color: C.line,
    width: 2,
  });
  addText(slide, "Zone head", "开头", {
    left: 120,
    top: 478,
    width: 64,
    height: 24,
  }, {
    fontSize: "12pt",
    color: C.muted,
  });
  addText(slide, "Zone middle", "中部", {
    left: 276,
    top: 478,
    width: 64,
    height: 24,
  }, {
    fontSize: "12pt",
    color: C.muted,
    alignment: "center",
  });
  addText(slide, "Zone tail", "结尾", {
    left: 446,
    top: 478,
    width: 58,
    height: 24,
  }, {
    fontSize: "12pt",
    color: C.muted,
    alignment: "right",
  });
  addText(slide, "Figure placeholder", "待选图", {
    left: 185,
    top: 370,
    width: 244,
    height: 58,
  }, {
    fontSize: "28pt",
    bold: true,
    color: "#AEB4AE",
    alignment: "center",
  });

  addText(slide, "Tradeoff keypoint", "要不要丢弃已有成果，取决于要求的性质与返工成本", {
    left: 72,
    top: 606,
    width: 510,
    height: 42,
  }, {
    fontSize: "14pt",
    bold: true,
    lineSpacing: 0.98,
  });

  addRule(slide, "Comparison split", {
    left: 588,
    top: 164,
    width: 0,
    height: 498,
  }, {
    color: C.line,
    width: 1,
  });

  addText(slide, "Ordinary multi-turn heading", "普通多轮对话", {
    left: 636,
    top: 164,
    width: 330,
    height: 38,
  }, {
    fontSize: "19pt",
    bold: true,
  });
  addText(slide, "Ordinary multi-turn detail", "多次补充散落在对话历史中", {
    left: 636,
    top: 204,
    width: 490,
    height: 30,
  }, {
    fontSize: "12pt",
    color: C.muted,
  });

  const ordinary = [
    { left: 636, label: "用户补充 1" },
    { left: 802, label: "模型回复" },
    { left: 968, label: "用户补充 2" },
    { left: 1134, label: "模型回复" },
  ];
  for (const item of ordinary) {
    addBox(slide, `${item.label} box`, {
      left: item.left,
      top: 254,
      width: 122,
      height: 66,
    }, {
      fill: C.white,
      lineColor: C.line,
      lineWidth: 1,
      radius: 12,
    });
    addText(slide, `${item.label} text`, item.label, {
      left: item.left + 10,
      top: 273,
      width: 102,
      height: 28,
    }, {
      fontSize: "13pt",
      bold: true,
      alignment: "center",
      verticalAlignment: "middle",
    });
  }
  for (const x of [758, 924, 1090]) {
    addArrow(slide, `Ordinary arrow ${x}`, {
      left: x,
      top: 287,
      width: 44,
      height: 0,
    }, {
      color: C.red,
      width: 2,
    });
  }

  addText(slide, "Harness loop heading", "Harness 内部多轮模型调用", {
    left: 636,
    top: 386,
    width: 450,
    height: 38,
  }, {
    fontSize: "19pt",
    bold: true,
  });
  addText(slide, "Harness loop detail", "一条用户消息，可能对应多次模型调用", {
    left: 636,
    top: 426,
    width: 530,
    height: 30,
  }, {
    fontSize: "12pt",
    color: C.muted,
  });

  const loop = [
    { left: 636, label: "用户任务", fill: C.softYellow, line: C.yellow },
    { left: 754, label: "模型", fill: C.white, line: C.line },
    { left: 872, label: "工具调用", fill: C.softRed, line: C.red },
    { left: 990, label: "工具结果", fill: C.softRed, line: C.red },
    { left: 1108, label: "模型\n下一轮", fill: C.white, line: C.line },
  ];
  for (const item of loop) {
    addBox(slide, `${item.label} box`, {
      left: item.left,
      top: 476,
      width: 100,
      height: 76,
    }, {
      fill: item.fill,
      lineColor: item.line,
      lineWidth: 1,
      radius: 12,
    });
    addText(slide, `${item.label} text`, item.label, {
      left: item.left + 8,
      top: 495,
      width: 84,
      height: 40,
    }, {
      fontSize: "13pt",
      bold: true,
      alignment: "center",
      verticalAlignment: "middle",
      lineSpacing: 0.9,
    });
  }
  for (const x of [740, 858, 976, 1094]) {
    addArrow(slide, `Harness arrow ${x}`, {
      left: x,
      top: 514,
      width: 10,
      height: 0,
    }, {
      color: C.yellow,
      width: 2,
    });
  }
  addRule(slide, "Harness loop return rail", {
    left: 1208,
    top: 552,
    width: 0,
    height: 42,
  }, {
    color: C.red,
    width: 2,
    style: "dashed",
  });
  addRule(slide, "Harness loop return bottom", {
    left: 690,
    top: 594,
    width: 546,
    height: 0,
  }, {
    color: C.red,
    width: 2,
    style: "dashed",
  });
  slide.shapes.add({
    geometry: "connector",
    kind: "straight",
    name: "Harness loop return arrow",
    position: {
      left: 690,
      top: 516,
      width: 0,
      height: 78,
      verticalFlip: true,
    },
    line: {
      style: "solid",
      fill: C.red,
      width: 2,
    },
    head: {
      type: "triangle",
      width: "sm",
      length: "sm",
    },
    cap: "flat",
  });
  addText(slide, "Harness loop return label", "工具结果继续进入上下文", {
    left: 810,
    top: 606,
    width: 300,
    height: 28,
  }, {
    fontSize: "12pt",
    bold: true,
    color: C.redDark,
    alignment: "center",
  });
}

const outputPath = path.join(
  __dirname,
  "Agent_使用入门_P1-P5_grid原型.pptx",
);
const pptx = await PresentationFile.exportPptx(presentation);
await pptx.save(outputPath);
await fs.chmod(outputPath, 0o644);
await fs.rm(`${outputPath}.inspect.ndjson`, { force: true });
console.log(outputPath);
