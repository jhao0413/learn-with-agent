# Week 1 Review

## 本周完成情况

- [x] 看过 `webpack` 核心概念
- [x] 理解了 `entry / output / dependency graph / loader / plugin`
- [x] 跑过 `webpack` 最小 demo
- [x] 跑过 `Vite` 最小 demo
- [x] 写完 `notes/week-1-why-vite.md`
- [x] 写完 `interview/week-1-qa.md`

## 本周最大收获

- 收获 1：webpack 让我建立了从入口、依赖图到 bundle 的传统 bundler 心智模型
- 收获 2：Vite 不只是更快，而是把开发期从先整包构建改成了依赖预构建加源码按需加载
- 收获 3：开发期不先整包不代表生产期不打包，生产环境仍然要关注请求数量、缓存和产物优化

## 还模糊的地方

- 模糊点 1：Vite 的依赖预构建具体做了什么
- 模糊点 2：Vite 的 HMR 为什么更细粒度
- 模糊点 3：webpack 在大项目里为什么更新链路会变重

## 下周进入前的判断

如果下面 3 个问题里有 2 个以上答不顺，先回看本周内容：

1. `webpack` 的依赖图是什么意思？
2. `Vite` 为什么开发期更快？
3. 开发期不先全量打包，为什么生产期还是要打包？

## 给下周的提醒

- 不要急着追源码，先把运行链路讲顺
- `vite+` 重点看定位和增强点，不要把它理解成“只是一个插件集”
