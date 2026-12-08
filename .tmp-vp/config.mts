import { defineConfig } from 'vitepress'
import { bookContainers } from '../.vitepress/md-containers.mjs'
export default defineConfig({
  srcDir: 'src',
  outDir: 'dist-test',
  markdown: { config(md) { md.use(bookContainers) } }
})
