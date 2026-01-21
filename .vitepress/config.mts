import { defineConfig } from 'vitepress'
import mathjax3 from 'markdown-it-mathjax3'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "我的学习笔记",
  description: "分享物理与数学",
  
  // 这里是开启数学公式的关键配置
  markdown: {
    config: (md) => {
      md.use(mathjax3)
    }
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '数学笔记', link: '/math-examples' }
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: '数学公式测试', link: '/math-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})