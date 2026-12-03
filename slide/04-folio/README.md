# Folio 原型

P1–P5 的 16:9 可编辑 PPTX 原型，共 5 张静态页。版式以冷白背景、中文宋体、期刊式细分隔栏和黄到红的强调色序为主。

## 重建

依赖不随源文件打包。使用 Codex 本地演示运行时：

```sh
RUNTIME_NODE_MODULES="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules" \
node deck.mjs
```

也可以在具备 `@oai/artifact-tool@2.8.196` 的环境中执行 `npm run build`。

## 文件

- `deck.mjs`：完整幻灯片构建源文件
- `Agent使用入门_P1-P5_Folio.pptx`：演讲用成品

所有页面内容均由可编辑文字和矢量形状构成。P4 模板与说明、P5 的 Lost in the Middle 原始实验图均留有明确待补占位。
