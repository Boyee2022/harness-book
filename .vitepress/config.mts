import { defineConfig } from 'vitepress'
import nav from '../nav.json'
import { bookFootnotes } from './md-footnotes.mjs'
import { bookContainers, bookDeck, bookQuoteChat } from './md-containers.mjs'

export default defineConfig({
  lang: 'zh-CN',
  title: '从许愿到插件',
  description: '一个人怎么带一支工程队',
  base: '/harness-book/',
  srcDir: 'book',
  outDir: '.vitepress/dist',
  // 全书只有一套纸墨主题，深色模式下站点自带的深色变量会盖过这套调色板，
  // 侧栏会变成深底深字，所以固定亮色，不提供切换。
  appearance: false,
  markdown: {
    config(md) {
      md.use(bookFootnotes)
      md.use(bookContainers)
      md.use(bookQuoteChat)
    }
  },
  themeConfig: {
    nav: nav.nav,
    sidebar: nav.sidebar,
    footer: {
      message: nav.author ? '作者：' + nav.author : '',
      copyright: '© 2026 Boyee · 正文 CC BY-SA 4.0 · 代码 MIT'
    },
    outline: { level: [2, 3], label: '本页' },
    docFooter: { prev: '上一章', next: '下一章' },
    search: { provider: 'local' }
  }
})
