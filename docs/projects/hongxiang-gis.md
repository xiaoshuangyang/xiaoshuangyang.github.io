# 鸿象应急指挥调度平台

> GIS 一张图与仪表盘 · 2023.09 - 至今

**项目角色**：GIS 前端开发（2D/3D 一张图、仪表盘低代码、Overlay 模式承载）

**项目技术**：React、UmiJS、TypeScript、Cesium、OpenLayers、ECharts、Semi Design

## 项目介绍

面向应急指挥场景的 GIS 综合平台，涵盖 2D/3D 一张图、可配置仪表盘（卡片 + grid 布局）、组件自动化动作引擎、Overlay 模式承载（租户模板与用户实例）及移动端适配等多个子系统。

## 我的职责

- 基于 Cesium/OpenLayers 开发 2D/3D 一张图核心功能：完成测距、水平面积、贴地面积、测高差、海拔测量等三维量算工具链，并实现地图取点（坐标字段拾取）能力在配置侧与地图侧的贯通
- 参与仪表盘低代码引擎开发：卡片配置、grid 布局、可视化配置面板，以及自动化动作引擎（70+ 动作能力目录、schema 驱动的通用参数表单、触发规则与剧本侧 DSL 一致性校验）
- 主导 Overlay 模式承载体系的前端方案与落地：公共生命周期、运行会话、收起保活、退出清理审计，实现"租户模板 → 用户实例"模型并完成真实后端联调（find-or-create 实例解析、乐观锁冲突处理、模板更新二选交互）
- 接入三维地形管理、粒子特效、第一/第三/自由视角漫游等高级渲染能力，并统一纳入自动化动作体系
- 输出 M1~M4 技术方案、前后端对接文档与联调验收清单，推动前后端契约对齐与联调缺陷闭环修复

## 问题与解决方案记录

### 记录一：依赖提升导致 rc-textarea 版本错乱，页面白屏

**背景 / 现象**：automation-rule 页面白屏，React 报 `cloneElement(undefined)` 类错误，且只在特定页面复现。

**排查**：报错栈指向 antd 的 TextArea → rc-input 的 BaseInput 需要 `inputElement` prop。检查 webpack 解析策略，发现历史配置把 `resolve.modules` `clear()` 后以**绝对路径优先**——所有裸包名只从主项目顶层 `node_modules` 解析，跳过了各包自带的嵌套版本。

**根因**：npm 依赖提升（hoist）把 `rc-textarea@1.10.2` 提到顶层，而 antd 4.24.16 声明的是 `~0.4.7`。于是 antd 的 TextArea 被解析到 1.10.2，它依赖的 `rc-input` 又落到顶层 0.1.4（本应是嵌套的 1.8.0）。rc-input@0.1.4 的 BaseInput 需要 `inputElement`，而 1.10.2 不传 → `cloneElement(undefined)` 抛错。

**解法**：全局 `resolve.modules` 改回「逐级向上 `node_modules` 优先，绝对路径只作末尾兜底」；对 GIS 本地源码目录单独用 rule 级 resolve 保持主项目 `node_modules` 优先——否则 GIS 包自带的 zustand/antd 副本会造成双实例、地图状态错乱。

**经验**：多 UI 库并存的项目里，webpack 解析顺序会悄悄改写依赖图。“绝对路径优先”看起来干净，实际破坏了 npm 的嵌套版本机制。遇到 `cloneElement(undefined)` 这类报错，第一步先确认各包实际解析到的版本。

### 记录二：dev 环境 SSE 流式对话收不到任何帧

**背景 / 现象**：AI 地图智能体的流式对话接口，生产环境正常，本地 dev 下几十秒收不到一个字节；用 curl 手测又一切正常。

**排查**：带 `Accept-Encoding: gzip` 请求代理，响应头出现 `Content-Encoding: gzip`，8 秒内 body 仅 10 字节——响应被压缩后压在缓冲区里。

**根因**：UmiJS 4 的 dev server 无条件挂载 compression 中间件，`text/event-stream` 属于 `text/*` 被判定为可压缩；而 SSE 每帧只有几十字节，攒不满 zlib 默认 16KB 的压缩块就一直缓冲。curl 不带 Accept-Encoding 头所以正常；浏览器 `fetch` 必带该头且属 forbidden header，前端无法自行去掉。

**解法**：开发代理的 `onProxyRes` 中把 `text/event-stream` 的 Content-Type 改写为不可压缩的 `application/octet-stream`，压缩中间件判定不可压缩后明文实时透传。客户端用 `fetch + ReadableStream` 手动解析、只判 `resp.ok` 不校验 Content-Type，因此零影响。生产走 nginx（event-stream 不压缩 + `proxy_buffering off`），不经过该中间件。

**经验**：SSE 卡帧优先排查压缩与缓冲两处（dev server 压缩中间件、nginx 的 gzip 与 proxy_buffering）。改 Content-Type 绕开压缩是低成本解法，但若客户端强校验 MIME 类型（如原生 EventSource），需要另想方案。

### 记录三：Cesium 在 UmiJS 构建体系下的集成

**背景**：Cesium 官方包体积巨大且强依赖静态资源目录结构（Workers / Assets / Widgets），包入口是 CJS，与 webpack 浏览器构建不兼容，直接 import 会解析到 Node 版入口报错。

**解法**：构建期把 `cesium` 设为 webpack external（映射到全局 `Cesium`），页面由 headScripts 注入 `/cesium/Cesium.js`；再写一个构建后置脚本，把 `node_modules/cesium/Build/Cesium` 中所需的静态资源按原始目录结构复制到 `public/cesium`，运行时按官方相对路径加载。

**经验**：大体积、强依赖静态资源布局的库适合「external + 静态托管」而不是打进 bundle；静态资源随依赖版本升级必须同步更新，把复制动作脚本化并固化进构建流程，避免“升级了 npm 包、线上还是旧资源”的隐性错位。
