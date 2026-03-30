# 01 Frontend Tooling

这个专题覆盖 `webpack`、`Vite`、`vite+`、`Next.js` 的定位差异，以及 `AST` 在工程化中的作用。

## 本轮目标

- 能解释 4 个工具分别解决什么问题，以及它们不在同一层竞争的原因。
- 能说明 `vite+` 在 `Vite` 基础上的增强点，而不是只把它当成“更快的 Vite”。
- 能理解 `AST` 的最小闭环：`parse -> traverse -> transform -> generate`。
- 能回答一组围绕选型、原理和面试表达的高频问题。

## 周期和节奏

- 周期：`2026-03-25` 到 `2026-04-21`
- 投入：每周约 `5 小时`
- 节奏：`2 小时概念` + `2 小时最小实验` + `1 小时输出总结`

## 建议产出

- `notes/`：每周概念总结、差异表、术语解释
- `demos/`：最小可运行实验，用来验证 webpack、Vite、Next.js、AST 的区别
- `interview/`：高频问答、口述提纲、选型表达模板
- `weekly/`：每周复盘、疑问和下周安排

## 关键问题

- 为什么 `webpack` 能帮助理解 `Vite` 的出现？
- `Vite` 为什么开发阶段快，但生产阶段仍然需要 bundling？
- `vite+` 增强的是构建速度、工具协同，还是团队工程治理？
- `Next.js` 为什么更像应用框架，而不只是构建工具？
- `AST` 为什么会同时出现在 `webpack`、`Vite`、`vite+`、`Next.js` 的底层链路里？

## 对应文档

- 设计文档：`../docs/superpowers/specs/2026-03-25-frontend-tooling-learning-design.md`
- 学习计划：`../docs/superpowers/plans/2026-03-25-frontend-tooling-study-plan.md`
