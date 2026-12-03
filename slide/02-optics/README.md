# 02 Optics

《Agent 使用入门》P1–P5 的原型稿，中文 16:9，共 5 页。

## 文件

- `Agent_使用入门_P1-P5_02-optics.pptx`：演讲可打开的成品。
- `generate.js`：可重建 PPTX 的源文件。页面元素均为 PowerPoint 原生文本与形状。
- `package.json`：只声明外部依赖 `pptxgenjs@4.0.1`，不包含 `node_modules`。

## 重建

```bash
npm install
npm run build
```

默认输出 `Agent_使用入门_P1-P5_02-optics.pptx`。也可以通过参数指定输出路径：

```bash
node generate.js path/to/output.pptx
```

## 页面对应

1. 封面，仅保留标题与必要的分享属性。
2. 使用历史、两个核心问题、第一问答案和第二问的三个 Engineering 方向，全部在同一定格页面。
3. 同一项 HTML Slide 任务的三种 Prompt，以三列 Chat 形式并排。
4. 结构化 Prompt 模板与逐项说明，内容留给讲者归纳后补齐。
5. Lost in the Middle 图片位置，以及普通多轮、Harness 多轮调用和“接着改 / 重跑”的判断方式。

## 待补素材

- P3 的 `XXXX`、`XXX`、第二与第三种完整 Prompt、原始材料。
- P3 的“大肥鱼疑惑表情包”。
- P4 的共通模板正文、各部分说明和第三种 Prompt 的整理结果。
- P5 的 Lost in the Middle 原始实验图或据原图整理的版本。

Lost in the Middle 参考：<https://aclanthology.org/2024.tacl-1.9/>

## 视觉基调

冷白研究图版配深色正文，以黄、橙、红作为由宽到窄的聚焦层。封面和内容页反复使用中心准星、同心光学环、放大观察框与光谱短条；三种 Chat、模板局部观察和双区流程分别使用不同构图。

字体按 macOS 常用字体设置：`PingFang SC` 为主，封面英文标题使用 `Arial Black`。字体不随源文件打包。
