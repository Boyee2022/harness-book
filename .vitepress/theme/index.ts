import DefaultTheme from 'vitepress/theme'
import './custom.css'
import { initInteractive } from './interactive'

// 站点侧交互：抽卡、测验判定、自检清单。
// 站点是单页应用，换页不重载，所以每换一页要重新绑定一遍。
export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    const boot = () => {
      // 构建期会跑 SSR，那时没有 DOM，也没有 requestAnimationFrame
      if (typeof window === 'undefined') return
      // 等 Vue 把新页面的 DOM 挂上
      window.requestAnimationFrame(() => window.requestAnimationFrame(initInteractive))
    }
    router.onAfterRouteChanged = () => boot()
    if (typeof window !== 'undefined') {
      window.addEventListener('DOMContentLoaded', boot)
    }
  }
}
