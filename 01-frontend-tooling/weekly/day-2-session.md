# Day 2 Session

建议总时长：`60` 到 `90` 分钟。

## Session Checklist

- [ ] 用 `5` 分钟先复述 Day 1 的两句核心话：
- [ ] `webpack` 的核心是从入口构建依赖图并产出 bundle。
- [ ] `Vite` 的关键是开发阶段按原生 `ESM` 按需提供模块，而不是先整包构建。
- [ ] 打开 `demos/week-1-webpack-baseline/webpack.config.js`、`src/index.js`、`public/index.html`，弄清 `entry / output / devServer` 分别在链路里的位置。
- [ ] 对照 `demos/week-1-vite-baseline/index.html` 和 `src/main.js`，看清为什么 `index.html` 在 `Vite` 里本身就是开发入口的一部分。
- [ ] 如果今天愿意跑 demo，就先跑 `week-1-webpack-baseline`，观察首次启动和改 `src/message.js` 之后的反馈。
- [ ] 再跑 `week-1-vite-baseline`，同样观察首次启动和改 `src/message.js` 之后的反馈。
- [ ] 回到 [notes/week-1-why-vite.md](../notes/week-1-why-vite.md)，把 `Demo 观察记录`、`一句话总结`、`本周还没完全想清楚的问题` 至少先补一版。
- [ ] 回到 [interview/week-1-qa.md](../interview/week-1-qa.md)，补完第 `2` 题和第 `3` 题的展开版，至少各写一个你自己的例子。
- [ ] 最后回到 [weekly/week-1-review.md](./week-1-review.md)，把 `本周完成情况` 和 `本周最大收获` 先填掉。

## 今天重点看什么

今天不要再扩资料，重点只看这两个开发期链路：

1. `webpack`：`entry -> dependency graph -> bundle -> dev server`
2. `Vite`：`index.html -> type="module" -> /src/main.js -> 按需转换 -> HMR`

如果你今天能把这两条顺着讲出来，Week 1 就真正开始稳了。

## 今天的最低完成线

如果今天不想装依赖，最低只要完成这 `3` 件事：

1. 静态对比 `webpack.config.js` 和 `Vite` 的 `index.html`，写出它们各自的开发入口是什么
2. 在 `week-1-why-vite.md` 里写完 `Demo 观察记录` 和 `一句话总结`
3. 在 `week-1-qa.md` 里写完“为什么 `Vite` 生产环境仍然需要 bundling”

## 今天的最高完成线

如果今天状态好，可以再加这 `3` 件事：

1. 真的把两个 demo 都跑起来，并记录启动体感和改 `message.js` 后的反馈
2. 把 `week-1-review.md` 完整写完
3. 用自己的话讲清为什么 `Vite` 开发期不先整包，但生产期仍然要构建正式产物

## 观察提示

跑 demo 或看文件时，优先盯这几个点：

- `webpack` 的入口在配置里声明，浏览器最终拿到的是 bundle
- `Vite` 的入口直接从 `index.html` 开始，浏览器会按模块去请求源码
- 改同一个 `message.js` 时，注意你感受到的是“先整体准备再服务”，还是“请求到哪就处理到哪”

## 结束前自检

结束前，检查你能不能脱口而出这三句：

- `webpack` 更像先统一组织依赖图，再把结果交给浏览器。
- `Vite` 更像开发时围绕原生 `ESM` 按请求提供模块。
- `Vite` 快的是开发期链路，不代表生产环境不需要正式构建。

如果这三句你都能顺着说出来，今天就算达标。
