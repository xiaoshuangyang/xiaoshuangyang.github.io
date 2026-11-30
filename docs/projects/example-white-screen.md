# 示例：一次生产构建白屏问题排查

> 这是一篇问题记录模板示例（场景取自本项目）。写正式记录时可参考此结构：背景 → 现象 → 排查 → 根因 → 解法 → 经验。注意对公司业务信息脱敏。

## 背景

在鸿象平台（基于 UmiJS / Max）中执行生产构建后，部署到测试环境页面出现白屏，控制台报 `Unexpected token '<'`。

## 问题现象

- 本地 `dev` 环境一切正常
- 生产构建产物部署后白屏
- Network 面板中 JS 请求返回的是 HTML 页面而非脚本文件

## 排查过程

1. 打开 Network 面板，发现 `umi.js` 请求路径为 `/static/umi.js`，但实际返回了 `index.html`
2. 检查构建配置，确认 `publicPath` 配置与部署路径不一致
3. 服务器将未知路径回退到了 `index.html`（SPA history 回退策略）

## 根本原因

构建时 `publicPath` 使用了相对路径，而部署目录多了一层子路径，导致资源 404 后被回退到 `index.html`。

## 解决方案

构建时显式指定部署路径：

```ts
// .umirc.ts / config.ts
export default {
  publicPath: process.env.DEPLOY_BASE || '/'
}
```

```bash
DEPLOY_BASE=/subpath/ pnpm build
```

## 经验总结

- 白屏 + 返回 HTML = 资源路径问题，先看 Network 再猜代码
- `publicPath` 必须与实际部署路径严格一致
- 把这类环境差异配置抽成环境变量，避免每次手改
