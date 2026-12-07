import { oiijPreset } from '@oiij/unocss-preset'
import { defineConfig, presetAttributify, presetIcons, presetTypography, presetWebFonts, presetWind4, transformerAttributifyJsx, transformerCompileClass, transformerDirectives, transformerVariantGroup } from 'unocss'
import { presetAnimateCSS } from 'unocss-preset-animatecss'
import { presetAnimations } from 'unocss-preset-animations'
import { presetExtra } from 'unocss-preset-extra'
import { presetScrollbar } from 'unocss-preset-scrollbar'
import { presetShadcn } from 'unocss-preset-shadcn'
import presetTheme from 'unocss-preset-theme'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'

export default defineConfig({
  rules: [

  ],
  shortcuts: {

  },
  presets: [
    presetWind4({
      preflights: {
        reset: true,
      },
    }),
    presetAttributify({}),
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
        'width': '1.2em',
        'height': '1.2em',
      },
      collections: {
        custom: FileSystemIconLoader('./src/assets/icons'),
      },
    }),
    presetTypography(),
    presetWebFonts({
      fonts: {
        sans: 'DM Sans',
        serif: 'DM Serif Display',
        mono: 'DM Mono',
      },
    }),
    // presetDaisy(),
    presetExtra(),
    presetScrollbar(),
    oiijPreset(),
    presetTheme({
      theme: {

      },
    }),
    presetAnimations(),
    presetShadcn(
      {
        color: 'neutral',
      },
      {
        // shadcn-vue 基于 reka-ui
        componentLibrary: 'reka',
      },
    ),
    presetAnimateCSS(),
  ],
  content: {
    pipeline: {
      include: [
        // shadcn-vue 组件的变体定义位于 .ts 文件中
        /\.(vue|svelte|[jt]sx|mdx?|astro|elm|php|phtml|html)($|\?)/,
        '(components|src)/**/*.{js,ts}',
      ],
    },
  },
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
    transformerAttributifyJsx(),
    transformerCompileClass(),
  ],
})
