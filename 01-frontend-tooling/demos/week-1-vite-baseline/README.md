# Week 1 Vite Baseline

这个 demo 用来对照观察 `Vite` 的开发期体验。

## 目标

- 看到浏览器原生 `ESM` 的入口方式
- 观察源码按需加载和热更新体验
- 用和 `webpack` demo 相同的功能做对照

## 建议命令

```bash
npm install
npm run dev
```

## 观察点

- 首次启动时感受到的等待时间
- 改 `src/message.js` 后页面如何更新
- `index.html` 在 `Vite` 里为什么也是入口的一部分

## 文件说明

- `index.html`：开发期入口页面
- `src/main.js`：模块入口
- `src/message.js`：被入口导入的简单模块
