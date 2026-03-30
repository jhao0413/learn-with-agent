# Frontend Tooling Learning Design

**Topic:** `webpack / Vite / vite+ / Next.js / AST / interview`

**Date:** `2026-03-25`

**Learning window:** `2026-03-25` to `2026-04-21`

**Available time:** about `5 hours/week`

**Learner profile:** has already used `Vite` or `Next.js`, but wants a clearer model for practical usage, tooling principles, and interview answers.

---

## Goal

在 4 周内建立一套足够稳定的前端工程化认知，能够同时覆盖：

- 实际开发中的工具选型
- 面试中的原理表达
- 对构建工具底层链路的基本理解

这轮学习不是为了“精通所有配置细节”，而是为了把这几个概念串成一条清楚的演进路径：

`webpack -> Vite -> vite+ -> Next.js -> AST -> interview expression`

## Success Criteria

完成本专题后，应能做到：

- 解释 `webpack`、`Vite`、`vite+`、`Next.js` 的主要定位与边界
- 说清楚为什么 `Vite` 会出现，以及它为什么在开发阶段更快
- 说明 `vite+` 在 `Vite` 之上统一了哪些工具链能力
- 理解 `Next.js` 作为 React 全栈框架，与 Vite 系工具并不在同一层竞争
- 解释 `AST` 在代码转换、插件机制、编译工具中的作用
- 回答一组围绕选型、原理、渲染策略和构建链路的常见面试题

## Scope

本轮纳入范围：

- `webpack`：入口、输出、依赖图、loader、plugin、bundle、HMR 基本职责
- `Vite`：开发期原生 ESM、依赖预构建、按需转换、HMR、构建期 bundling
- `vite+`：统一命令入口、工具链整合、task runner、monorepo caching、工程治理定位
- `Next.js`：路由、`SSR / SSG / ISR / RSC`、应用框架边界、全栈能力
- `AST`：`parse -> traverse -> transform -> generate` 最小闭环，以及它在构建工具中的作用
- 面试表达：高频问题、选型题、对比题、原理题

## Out Of Scope

本轮刻意不展开：

- `webpack` 源码级深挖
- `Next.js` 的完整服务端能力、数据库接入和部署体系
- 复杂 Babel 插件开发
- 手写编译器、词法分析器和高级优化算法

## Design Decisions

### 1. 用“演进链”而不是“工具列表”来学

直接分别学 4 个工具，容易变成碎片化记忆。  
先理解 `webpack` 的 bundle 思维，再理解 `Vite` 为什么改成开发期原生 ESM，之后再看 `vite+` 为什么要把工具链统一起来，最后再把 `Next.js` 放回应用框架层，逻辑更稳。

### 2. 以最小实验为主，而不是纯资料堆积

学习方式以 `B + C` 为主：

- 小实验验证差异
- 输出总结逼迫自己整理表达

每周都必须有“跑过的 demo”和“写出来的说明”，否则知识很容易悬空。

### 3. 把 AST 学到“足够解释工程化”的层级

`AST` 会实际出现在这几个工具背后，但不需要单独升级成一门编译原理课程。  
本轮只要求：

- 知道 AST 是工具理解源码的中间表示
- 知道遍历和转换节点的基本流程
- 能结合 Vite 插件、Babel、SWC、压缩和代码转换来解释它的价值

### 4. 时间预算决定了节奏必须稳定

按每周 `5 小时`，不能把任务设计成高密度课程。  
合理节奏是：

- `2 小时` 概念和文档
- `2 小时` 最小实验
- `1 小时` 输出总结和面试表达

## Comparison Model

建议始终沿着这 4 个维度比较工具：

| 维度 | `webpack` | `Vite` | `vite+` | `Next.js` |
| --- | --- | --- | --- | --- |
| 核心定位 | bundler | build tool + dev server | unified toolchain | full-stack React framework |
| 主要问题 | 资源打包和依赖图 | 开发体验和现代构建 | 团队级工具链统一 | 应用框架和渲染架构 |
| 学习重点 | bundle 思维 | dev/build 双阶段 | 工具协同和治理 | SSR/RSC/路由/全栈边界 |
| AST 关联点 | loader / Babel / 压缩 | plugin transform | parser / transformer / minifier 链路 | SWC compiler / Turbopack |

## Weekly Architecture

### Week 1

从 `webpack` 进入，建立传统 bundler 心智模型，再看 `Vite` 为什么会出现。

### Week 2

聚焦 `Vite` 和 `vite+` 的关系：一个解决现代开发和构建问题，一个进一步统一工具链与团队工作流。

### Week 3

聚焦 `Next.js` 的框架层能力，理解它和 Vite 系工具并不是简单替代关系。

### Week 4

把 `AST`、构建链路和高频面试题串起来，形成完整表达。

## Deliverables

本轮学习建议至少产出：

- 4 份周总结笔记
- 4 组最小 demo 或实验记录
- 1 份工具差异对比表
- 1 份高频面试题清单
- 1 套自己的口述表达稿

## Suggested Local Structure

```text
01-frontend-tooling/
  notes/
  demos/
  interview/
  weekly/
```

说明：

- `notes/` 存放概念总结和差异表
- `demos/` 存放可运行实验
- `interview/` 存放题目、答案提纲和口述模板
- `weekly/` 存放每周复盘和问题清单

## Risks And Mitigations

- 时间有限：只做最小实验，不做大型项目。
- `vite+` 概念容易混淆：以官方 `2026-03-13` Alpha 公告为主，不把它等同于普通插件集合。
- `AST` 容易学深：只守住工程化所需的最小闭环，不扩展到编译原理大专题。

## Source Anchors

- webpack Concepts: <https://webpack.js.org/concepts/>
- Why Vite: <https://vite.dev/guide/why>
- Vite Guide: <https://vite.dev/guide/>
- Vite Plugin API: <https://vite.dev/guide/api-plugin/>
- Vite+ landing page: <https://vite.plus/>
- Announcing Vite+ Alpha (`2026-03-13`): <https://voidzero.dev/posts/announcing-vite-plus-alpha>
- Next.js Docs: <https://nextjs.org/docs>
- Next.js Compiler: <https://nextjs.org/docs/architecture/nextjs-compiler>
- Turbopack: <https://nextjs.org/docs/app/api-reference/turbopack>
- Babel Traverse: <https://babeljs.io/docs/babel-traverse>
- AST Explorer: <https://astexplorer.net/>
