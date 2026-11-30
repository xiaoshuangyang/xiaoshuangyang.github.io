import { defineConfig } from 'vitepress'

// https://vitepress.dev/zh/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: '焦昂 · 前端技术空间',
  description: '焦昂的个人简历与项目问题解决方案记录',

  // 部署到 https://xiaoshuangyang.github.io，base 保持 '/'
  base: '/',

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      { text: '项目记录', link: '/projects/' }
    ],

    sidebar: {
      '/projects/': [
        {
          text: '项目记录',
          items: [
            { text: '总览', link: '/projects/' },
            { text: '鸿象应急指挥调度平台', link: '/projects/hongxiang-gis' },
            { text: '阿Q验货', link: '/projects/aq-inspection' },
            { text: '墨加师家端小程序', link: '/projects/mojia-miniapp' },
            { text: 'UpToDate 案例大赛', link: '/projects/uptodate-case' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/xiaoshuangyang' }
    ],

    footer: {
      message: '基于 VitePress 构建，托管于 GitHub Pages',
      copyright: 'Copyright © 2026 焦昂'
    },

    outline: { label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    }
  },

  lastUpdated: true
})
