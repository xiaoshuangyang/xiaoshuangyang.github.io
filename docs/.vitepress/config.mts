import { defineConfig } from 'vitepress'

// https://vitepress.dev/zh/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: '我的技术空间',
  description: '个人简历与项目问题解决方案记录',

  // 部署到 https://<用户名>.github.io 仓库时用 '/'
  // 如果部署到普通仓库（如 resume），需改为 '/resume/'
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
            { text: '示例：EDMS 问题排查', link: '/projects/example-project' }
          ]
        }
      ]
    },

    socialLinks: [
      // 替换成你自己的 GitHub 主页
      { icon: 'github', link: 'https://github.com/your-username' }
    ],

    footer: {
      message: '基于 VitePress 构建，托管于 GitHub Pages',
      copyright: 'Copyright © 2026'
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
