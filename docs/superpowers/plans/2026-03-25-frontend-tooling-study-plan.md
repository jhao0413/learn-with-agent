# Frontend Tooling Study Plan

> Track this topic with checklist steps and small, runnable experiments. Favor demo output plus written explanation over passive reading.

**Goal:** 在 4 周内形成一套能用于实际选型、原理解释和面试表达的前端工程化认知，覆盖 `webpack / Vite / vite+ / Next.js / AST`。

**Architecture:** 按 `webpack -> Vite -> vite+ -> Next.js -> AST -> interview` 的顺序推进，每周固定为“概念理解 + 最小实验 + 输出总结”。用演进链避免碎片化学习，用小实验避免只停留在概念层。

**Tech Stack:** `webpack`, `Vite`, `vite+`, `Next.js`, `@babel/parser`, `@babel/traverse`, `AST Explorer`

---

### Task 1: Week 1 - `webpack` baseline and why `Vite`

**Files:**

- Create: `01-frontend-tooling/notes/week-1-why-vite.md`
- Create: `01-frontend-tooling/interview/week-1-qa.md`
- Create: `01-frontend-tooling/demos/week-1-webpack-baseline/`
- Create: `01-frontend-tooling/demos/week-1-vite-baseline/`
- Create: `01-frontend-tooling/weekly/week-1-review.md`

- [ ] Step 1: 阅读 `webpack` 核心概念，只抓 `entry / output / dependency graph / loaders / plugins / HMR`。
- [ ] Step 2: 用一页笔记回答“为什么 bundle-based dev server 在大项目里会变慢”。
- [ ] Step 3: 做一个最小 `webpack` demo，理解入口、依赖和输出产物。
- [ ] Step 4: 用 `Vite` 搭一个功能等价的小页面，观察启动速度和热更新体验。
- [ ] Step 5: 写 `week-1-why-vite.md`，主题限定为“Vite 为什么出现”。
- [ ] Step 6: 写 `week-1-qa.md`，至少准备这 3 题：
  - `webpack` 和 `Vite` 的核心差异是什么？
  - 为什么 `Vite` 开发阶段更快？
  - 为什么 `Vite` 生产环境仍然需要 bundling？
- [ ] Step 7: 在 `week-1-review.md` 记录 3 个本周最模糊的问题。

### Task 2: Week 2 - `Vite` internals and `vite+` positioning

**Files:**

- Create: `01-frontend-tooling/notes/week-2-vite-runtime.md`
- Create: `01-frontend-tooling/notes/week-2-vite-plus.md`
- Create: `01-frontend-tooling/interview/week-2-qa.md`
- Create: `01-frontend-tooling/demos/week-2-vite-plugin-or-config/`
- Create: `01-frontend-tooling/weekly/week-2-review.md`

- [ ] Step 1: 读 `Vite` 官方文档中关于 `why`, `features`, `plugin api` 的关键部分。
- [ ] Step 2: 画出 `Vite` 的开发期链路：依赖预构建、源码按需转换、浏览器原生 ESM、HMR。
- [ ] Step 3: 做一个最小配置或插件实验，观察 `transform` 这一层在做什么。
- [ ] Step 4: 以 `2026-03-13` 的 `Vite+ Alpha` 官方公告为锚点，总结 `vite+` 的定位。
- [ ] Step 5: 写 `week-2-vite-runtime.md`，只解释 `Vite` 的 dev/build 双阶段。
- [ ] Step 6: 写 `week-2-vite-plus.md`，明确回答“`vite+` 比 `Vite` 多了什么”。
- [ ] Step 7: 写 `week-2-qa.md`，至少准备这 3 题：
  - `vite+` 和 `Vite` 的关系是什么？
  - `vite+` 的升级重点是性能、体验，还是统一工具链？
  - `Vite` 插件为什么常常会碰到代码转换？
- [ ] Step 8: 在 `week-2-review.md` 记录你对 `vite+` 最容易误解的 2 个点。

### Task 3: Week 3 - `Next.js` as framework, not just a build tool

**Files:**

- Create: `01-frontend-tooling/notes/week-3-nextjs-positioning.md`
- Create: `01-frontend-tooling/notes/week-3-selection-matrix.md`
- Create: `01-frontend-tooling/interview/week-3-qa.md`
- Create: `01-frontend-tooling/demos/week-3-nextjs-baseline/`
- Create: `01-frontend-tooling/weekly/week-3-review.md`

- [ ] Step 1: 读 `Next.js` 官方文档中 `routing`, `rendering`, `compiler`, `turbopack` 的概览。
- [ ] Step 2: 做一个最小 `Next.js` demo，感受路由、页面结构和框架约束。
- [ ] Step 3: 写一张对比表，维度固定为 `routing / SEO / SSR / RSC / full-stack capability / deployment mental model`。
- [ ] Step 4: 写 `week-3-nextjs-positioning.md`，主题限定为“Next.js 为什么更像应用框架”。
- [ ] Step 5: 写 `week-3-selection-matrix.md`，回答不同项目分别适合 `Vite`、`vite+` 或 `Next.js`。
- [ ] Step 6: 写 `week-3-qa.md`，至少准备这 3 题：
  - `Next.js` 和 `Vite` 是不是替代关系？
  - 什么时候优先选 `Next.js`？
  - `Next.js` 的 `SWC` 和 `Turbopack` 解决什么问题？
- [ ] Step 7: 在 `week-3-review.md` 记录 1 个你最认可的选型标准和 1 个仍然模糊的边界。

### Task 4: Week 4 - `AST` and interview consolidation

**Files:**

- Create: `01-frontend-tooling/notes/week-4-ast-basics.md`
- Create: `01-frontend-tooling/interview/final-qa-bank.md`
- Create: `01-frontend-tooling/interview/final-speaking-outline.md`
- Create: `01-frontend-tooling/demos/week-4-ast-transform/`
- Create: `01-frontend-tooling/weekly/week-4-review.md`

- [ ] Step 1: 用 `AST Explorer` 看一段简单代码的 AST 结构，先识别函数、变量、调用表达式。
- [ ] Step 2: 用 `@babel/parser` 和 `@babel/traverse` 做一个最小实验，比如批量改变量名或移除 `console.log`。
- [ ] Step 3: 写 `week-4-ast-basics.md`，只讲最小闭环：`parse -> traverse -> transform -> generate`。
- [ ] Step 4: 把 `AST` 和 `webpack / Vite / vite+ / Next.js` 串起来，分别写出它在哪一层出现。
- [ ] Step 5: 汇总高频问题到 `final-qa-bank.md`，建议至少覆盖 12 题。
- [ ] Step 6: 把最终口述提纲写进 `final-speaking-outline.md`，要求能在 5 分钟内讲清全链路。
- [ ] Step 7: 在 `week-4-review.md` 记录这轮学习后你最想继续深挖的 2 个方向。

## Weekly Time Budget

- 概念阅读：`2 小时`
- 最小实验：`2 小时`
- 输出总结：`1 小时`

如果某周超时，优先保留：

1. 一次最小实验
2. 一篇本周总结
3. 一组面试问答

## Command Suggestions

这些命令不是现在必须执行的内容，而是后续做 demo 时可直接参考：

```bash
npm create vite@latest week-1-vite-baseline
npx create-next-app@latest week-3-nextjs-baseline
npm i -D @babel/parser @babel/traverse @babel/generator
```

`webpack` 的最小 demo 建议直接从最简 starter 开始，不要把时间花在复杂配置上。

## Final Checkpoint

这轮计划结束时，至少要能脱稿回答：

- `webpack` 和 `Vite` 的差异
- `vite+` 在 `Vite` 基础上的增强点
- `Next.js` 为什么不只是构建工具
- `AST` 在工程化里为什么重要
- 什么时候选 `Vite / vite+ / Next.js`

如果这 5 个问题仍然说不顺，优先回看自己的 demo 和周总结，而不是继续加新资料。
