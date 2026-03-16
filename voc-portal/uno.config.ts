import { defineConfig, presetWind4, transformerDirectives, transformerVariantGroup } from 'unocss'

export default defineConfig({
  presets: [
    //使用 Wind4 预设，提供类似 Tailwind CSS 的功能
    presetWind4({
      //启用 CSS 重置，统一浏览器默认样式
      preflights: {
        reset: true,
      },
    }),
  ],
  transformers: [
    /**
     * @transformerDirectives （ 写在 style 里）
     * |--@apply    合并原子类
     * |--@screen   响应式
     * |--@theme    获取主题变量
     * @transformerVariantGroup （括号合并同类前缀支持变体组）
     * 
     */
    transformerDirectives(),transformerVariantGroup()
  ],
})
