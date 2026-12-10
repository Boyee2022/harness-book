import { defineConfig } from 'vitepress'
import nav from '../nav.json'
import { bookFootnotes, bookFootnoteFix } from './md-footnotes.mjs'
import { bookContainers, bookDeck, bookQuoteChat } from './md-containers.mjs'
import { bookInteractive } from './md-interactive.mjs'
import { bookBlocks } from './md-blocks.mjs'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Happy Coding',
  description: '快乐、高效、科学地与 AI 协作',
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
      md.use(bookBlocks)
      md.use(bookInteractive)
      // 必须排在所有容器之后：core ruler 按注册顺序执行，
      // 跑早了容器还没渲染成 html_block，容器里的 [^N] 就漏了。
      md.use(bookFootnoteFix)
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
