# 项目记录总览

这里汇总我参与过的项目，每个项目记录其背景、我承担的职责，以及开发过程中遇到的**问题与解决方案**。

## 项目列表

| 项目 | 时间 | 技术栈 | 记录 |
| --- | --- | --- | --- |
| [鸿象应急指挥调度平台](/projects/hongxiang-gis) | 2023.09 - 至今 | React · UmiJS · Cesium · OpenLayers | [查看](/projects/hongxiang-gis) |
| [阿Q验货](/projects/aq-inspection) | 2023.03 - 2025.03 | Vue2 · Element UI · OpenLayers · 高德地图 | [查看](/projects/aq-inspection) |
| [墨加师家端小程序](/projects/mojia-miniapp) | 2024.03 - 2024.06 | 微信小程序原生 · 分包架构 | [查看](/projects/mojia-miniapp) |
| [UpToDate 临床顾问案例大赛](/projects/uptodate-case) | 2025.03 - 2026.04 | React · Ant Design · jeecg-boot (Vue3) | [查看](/projects/uptodate-case) |

## 如何写新的问题记录

直接在 `docs/projects/` 下新建一个 Markdown 文件，然后在 `docs/.vitepress/config.mts` 的 sidebar 里加一条链接。推荐按下面的结构写：

```md
# 项目名：某个问题

## 背景
当时在做什么功能，什么环境下出的问题。

## 问题现象
报错信息 / 异常表现 / 复现步骤。

## 排查过程
一步步怎么定位的，用了什么工具（断点、日志、性能面板等）。

## 根本原因
一句话说清根因。

## 解决方案
最终怎么修的，附关键代码或配置。

## 经验总结
以后如何避免 / 可复用的检查清单。
```

可以参考现成的示例：[一次生产构建白屏问题排查](/projects/example-white-screen)。
