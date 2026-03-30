# Week 1 Webpack Baseline

这个 demo 用来建立传统 bundler 心智模型，不追求复杂配置。

## 目标

- 看到入口文件如何收集依赖
- 看到产物如何从源码变成 bundle
- 观察开发服务器和热更新的基本体验

## 建议命令

```bash
npm install
npm run dev
```

## 观察点

- 首次启动时需要准备哪些内容
- 改 `src/message.js` 后页面如何更新
- `webpack.config.js` 里哪些配置和“依赖图 -> bundle -> dev server”直接相关

## 文件说明

- `src/index.js`：入口文件
- `src/message.js`：被入口依赖的简单模块
- `public/index.html`：开发服务器托管的页面
- `webpack.config.js`：最小可读配置
