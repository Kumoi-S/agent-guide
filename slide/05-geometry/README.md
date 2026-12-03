# Agent 使用入门｜P1–P5 几何原型

## 内容范围

- P1：纯封面。
- P2：使用历史、两个问题、第一问答案与第二问学习路径，共用一张静态页。
- P3：三种常见 Prompt 的并排 Chat 展示。
- P4：结构化 Prompt 模板页，模板字段与说明保留待补。
- P5：接着改与重新跑的判断，附 Lost in the Middle 图片占位和多轮调用对照。
- DSH、实验启动和实验结果均为现场内容，不设独立页；不包含 P6。

## 重建

依赖保持在当前目录之外，不提交虚拟环境或 `node_modules`。

```bash
python3 -m venv /tmp/agent-guide-slide-venv
/tmp/agent-guide-slide-venv/bin/pip install -r requirements.txt
/tmp/agent-guide-slide-venv/bin/python build_deck.py
```

生成文件：

```text
Agent使用入门_P1-P5_几何原型.pptx
```

## 编辑说明

- 画布为 16:9，全部元素均由 PowerPoint 原生文本、形状和连接线构成。
- 封面与各内容页共用一个“实体方块、嵌套框与邻接色块”的视觉母题。
- 浅灰白背景、黄至红强调色、黑色文字；没有位图、外部媒体或版式依赖。
- `待补`区域是版面上可直接编辑的占位元素。替换 Lost in the Middle 图片时，保留图形框和来源说明。
