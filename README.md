<div align="center">

# Vue Starter

<p>Vue 3 + Vite + TypeScript 的开箱即用启动模板</p>

<a href="https://vuejs.org/"><img src="https://img.shields.io/badge/Vue-3.5-4FC08D?logo=vue.js&logoColor=white" alt="Vue" /></a>
<a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" /></a>
<a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
<a href="https://unocss.dev/"><img src="https://img.shields.io/badge/UnoCSS-66-4B5563?logo=unocss&logoColor=white" alt="UnoCSS" /></a>
<a href="https://www.naiveui.com/"><img src="https://img.shields.io/badge/Naive_UI-2-5396EF" alt="Naive UI" /></a>
<a href="https://www.shadcn-vue.com/"><img src="https://img.shields.io/badge/shadcn--vue-latest-000000" alt="shadcn-vue" /></a>
<a href="https://pinia.vuejs.org/"><img src="https://img.shields.io/badge/Pinia-4-FFD859?logo=pinia&logoColor=black" alt="Pinia" /></a>
<a href="https://vitest.dev/"><img src="https://img.shields.io/badge/Vitest-5-6E9F18?logo=vitest&logoColor=white" alt="Vitest" /></a>
<a href="https://pnpm.io/"><img src="https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white" alt="pnpm" /></a>
<a href="https://github.com/oiij/vue-starter/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License" /></a>

</div>

---

一个「拿来即用」的 Vue 3 项目模板：内置文件路由、自动导入、多套 UI 方案、国际化、暗色主题、PWA 与 Nitro 服务端能力，让你把时间花在业务上，而不是配置上。

## ✨ 特性

- **文件路由**：`src/pages` 下的文件自动生成路由，支持 `definePage` 声明布局、标题、图标、缓存与父子结构。
- **自动导入**：Vue / Vue Router / Pinia / VueUse / Vue I18n 等 API，以及 `composables`、`stores`、`components` 全量自动导入。
- **多套 UI 方案**：Naive UI 负责后台类组件，shadcn-vue（reka-ui）负责可定制的原子组件，beui-vue 提供基于 motion-v 的动效组件。
- **UnoCSS**：Tailwind 兼容写法 + 属性化 + 图标 + 排版 + 动画预设，附带常用 shortcuts。
- **主题与暗色模式**：跟随系统 / 浅色 / 深色三种模式，状态持久化，Naive UI、shadcn-vue 与 beui-vue 主题同步。
- **国际化**：`vue-i18n` + `@oiij/auto-i18n`，语言自动识别与切换。
- **请求封装**：基于 Axios 的 `get` / `post`，内置 NProgress 与错误提示。
- **工程化**：ESLint（@antfu）、TypeScript 严格模式、Vitest、lint-staged、commitlint、cz-git。
- **PWA 与部署**：离线缓存、更新提示、构建版本标记，Nitro 提供服务端与 API 能力。
- **Markdown 即组件**：`.md` 文件可直接作为 Vue 组件导入（本页「关于」示例即渲染本 README）。

## 🧱 技术栈

| 分类         | 技术                                                                          |
| ------------ | ----------------------------------------------------------------------------- |
| 核心         | Vue 3.5 · Vite 8 · TypeScript 6 · Vue Router 5 · Pinia 4                      |
| UI           | Naive UI 2 · shadcn-vue（reka-ui）· beui-vue（motion-v）· @oiij/naive-ui      |
| 样式         | UnoCSS 66 · Less · PostCSS                                                    |
| 国际化       | vue-i18n 11 · @oiij/auto-i18n                                                 |
| 请求与工具   | Axios · @vueuse/core · es-toolkit · await-to-js · notivue · @yusufceng1z/ding |
| 工程化       | ESLint 10 · Vitest 5 · simple-git-hooks · lint-staged · commitlint · cz-git   |
| 构建与服务端 | Nitro · vite-plugin-pwa · vite-bundle-analyzer                                |

## 🚀 快速开始

环境要求：**Node.js >= 22**、**pnpm >= 10**（项目通过 `only-allow` 强制使用 pnpm）。

```bash
# 安装依赖
pnpm install

# 启动开发服务器（http://localhost:5678）
pnpm dev

# 生产构建（类型检查 + 构建）
pnpm build

# 本地预览构建产物
pnpm preview
```

开发服务器会把 `/api` 代理到 `http://127.0.0.1:5633`，可在 `config/index.ts` 中调整端口与代理。

## 📁 目录结构

```text
vue-starter/
├── .agents/                 # 项目规则与 AI 技能约定
├── config/                  # 应用常量（端口、API 前缀、代理）
├── plugins/                 # Vite 插件配置（自动导入、组件、路由、PWA 等）
├── public/                  # 静态资源
├── server/
│   └── routes/api/           # Nitro API 路由
├── src/
│   ├── assets/              # 样式、图标、图片
│   ├── components/          # 全局组件（自动导入）
│   │   ├── beui/            # beui-vue 动效组件（registry 复制）
│   │   └── ui/              # shadcn-vue 组件
│   ├── composables/         # 组合式函数（自动导入）
│   ├── layouts/             # 布局组件（vite-plugin-vue-layouts）
│   ├── lib/utils.ts         # cn 类名合并工具
│   ├── locales/             # 国际化文案
│   ├── modules/             # 应用模块注册（main.ts 中统一挂载）
│   ├── pages/               # 文件路由页面
│   ├── stores/              # Pinia stores（自动导入）
│   ├── test/                # 单元测试
│   ├── utils/               # 工具函数（http、图标渲染等）
│   ├── App.vue              # 根组件
│   └── main.ts              # 入口文件
├── components.json          # shadcn-vue CLI 配置
├── nitro.config.ts          # Nitro 配置（node preset）
├── uno.config.ts            # UnoCSS 配置
├── vite.config.ts           # Vite 配置
└── vitest.config.ts         # Vitest 配置
```

## 🧭 核心用法

### 文件路由与布局

`src/pages` 下的文件路径即路由路径；通过 `definePage` 声明页面元信息：

```ts
definePage({
  meta: {
    layout: 'default', // 使用 src/layouts/default.vue
    title: 'HOME', // 页面标题
    icon: 'i-mage-home', // 页面图标
    keepAlive: true, // 是否缓存
  },
})
```

> 需要嵌套菜单时，可在 `meta` 中追加 `parent: { title: 'GROUP', icon: 'i-mage-dashboard-check' }`。

- `src/layouts/default.vue`：带顶部导航的默认布局。
- `src/layouts/blank.vue`：无导航的空白布局。
- 顶部导航定义在 `BaseLayout.vue`，标题通过 `GLOBAL.MENU.*` 国际化。

### 自动导入

以下内容无需手写 `import`：

- Vue、Vue Router、Pinia、VueUse、Vue I18n、`@unhead/vue` 的 API
- `await-to-js` 的 `to`
- `src/composables/*`、`src/stores/*` 的导出
- `src/components/**/*.{vue,md}` 组件

配置见 [plugins/auto-import.ts](https://github.com/oiij/vue-starter/blob/main/plugins/auto-import.ts) 与 [plugins/components.ts](https://github.com/oiij/vue-starter/blob/main/plugins/components.ts)。

### 路径别名

`~` 指向 `src` 目录：

```ts
import AppStore from '~/stores/app-store'
import { get } from '~/utils/http'
```

### 状态管理

Pinia 已开启 `persistedstate`（持久化）与 `pinia-undo`（撤销）。示例：`src/stores/app-store.ts` 管理语言、颜色模式等。

```ts
const { isDark, colorMode } = storeToRefs(useAppStore())
isDark.value = true
```

### 请求

```ts
import { get, post } from '~/utils/http'

const data = await get<{ message: string }>('/hello', { id: 1 })
await post('/hello', { name: 'vue-starter' })
```

请求自动携带 `/api` 前缀，并内置 NProgress 与错误提示。

### 国际化

文案位于 `src/locales/zh-CN.json` 与 `en-US.json`，在组件中使用：

```vue
<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <span>{{ t('GLOBAL.language') }}</span>
</template>
```

### 主题

`useAppStore()` 提供 `isDark`、`colorMode` 与 `preferredDark`，支持 `auto` / `light` / `dark` 并持久化。Naive UI 主题通过 `NConfigProviders` 注入，shadcn-vue 则跟随 `.dark` 类切换 CSS 变量。

## 🎨 UI 与样式

### Naive UI

后台类组件默认使用 Naive UI，已配置 `NaiveUiResolver` 自动导入，直接写 `<NButton>`、`<NSelect>` 即可。全局主题与语言由 `App.vue` 中的 `NConfigProviders` 提供。

### shadcn-vue

项目已集成 [shadcn-vue](https://www.shadcn-vue.com/)，基于 `reka-ui` + UnoCSS（`unocss-preset-shadcn`），**不依赖 Tailwind**。

```bash
# 添加组件（生成到 src/components/ui）
pnpm dlx shadcn-vue@latest add input
```

```vue
<script setup lang="ts">
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Hello</CardTitle>
    </CardHeader>
    <CardContent>
      <Button variant="outline">
        Click me
      </Button>
    </CardContent>
  </Card>
</template>
```

约定：

- 组件生成目录：`src/components/ui`，别名统一使用 `~`（见 `components.json`）。
- 主题色：默认 `neutral`，可在 `uno.config.ts` 的 `presetShadcn` 中修改。
- 类名合并：新版组件使用 `cn` 包；`src/lib/utils.ts` 保留以兼容旧模板组件。

### beui-vue

[beui-vue](https://beui.stickerwu.net/) 是基于 motion-v 的 Vue 3 动效组件库，支持通过 shadcn-vue CLI 按需复制源码，组件与样式全部归项目所有。

```bash
# 添加组件（生成到 src/components/beui）
pnpm dlx shadcn-vue@latest add @beui-vue/button-base
pnpm dlx shadcn-vue@latest add @beui-vue/button-magnetic
```

在 `src/assets/index.ts` 中加载一次共享样式：

```ts
import '~/components/beui/styles.css'
```

```vue
<script setup lang="ts">
import MagneticButton from '~/components/beui/actions/MagneticButton.vue'
import ButtonBase from '~/components/beui/ButtonBase.vue'
</script>

<template>
  <MagneticButton ripple>
    磁吸按钮
  </MagneticButton>
  <ButtonBase variant="outline">
    ButtonBase
  </ButtonBase>
</template>
```

约定：

- 组件位于 `src/components/beui`，请保持该目录完整（组件共用 `core`、`sounds` 等文件）。
- `src/components/beui` 已排除在 ESLint 之外，避免自动修复改写第三方组件源码。
- 复制来的组件已加 `@ts-nocheck`，避免 motion-v 的类型拖慢 `vue-tsc`；重新执行 `add` 覆盖后需补回。
- 使用 `.dark` 切换暗色主题，与 shadcn-vue 保持一致。
- 也可以直接安装 npm 包 `beui-vue` 并引入 `beui-vue/style.css`，但会包含全部组件的样式。

### UnoCSS

使用 Tailwind 兼容的原子类（`presetWind4`），并提供常用 shortcuts：

| Shortcut          | 等价写法                                    |
| ----------------- | ------------------------------------------- |
| `wh-full`         | `w-full h-full`                             |
| `flex-center`     | `flex justify-center items-center`          |
| `flex-col-center` | `flex flex-col justify-center items-center` |
| `i-flex-center`   | `inline-flex justify-center items-center`   |
| `absolute-center` | 绝对定位居中                                |
| `fixed-center`    | 固定定位居中                                |
| `transition-base` | `transition-all duration-300 ease-in-out`   |

更多约定见 [AGENTS.md](./AGENTS.md)。

## 📜 脚本命令

| 命令               | 说明                        |
| ------------------ | --------------------------- |
| `pnpm dev`         | 启动开发服务器（端口 5678） |
| `pnpm build`       | 类型检查并构建生产版本      |
| `pnpm analyze`     | 构建并生成包体积分析报告    |
| `pnpm preview`     | 本地预览构建产物            |
| `pnpm lint`        | ESLint 检查                 |
| `pnpm lint:fix`    | ESLint 自动修复             |
| `pnpm type:check`  | vue-tsc 类型检查            |
| `pnpm test`        | Vitest（默认 watch 模式）   |
| `pnpm test --run`  | 单次运行测试                |
| `pnpm cz`          | 交互式规范提交              |
| `pnpm commit`      | pull + add + cz + push      |
| `pnpm update:deps` | 使用 taze 更新依赖          |

## 🌐 环境与代理

```ts
// config/index.ts
export const DEV_PORT = 5678 // 前端开发端口
export const SERVER_PORT = 5633 // 后端 API 端口
export const API_BASE_PREFIX = '/api' // API 前缀
export const DEV_PROXY = {
  [API_BASE_PREFIX]: `http://127.0.0.1:${SERVER_PORT}/`,
}
```

## 🧪 测试

```bash
pnpm test        # watch 模式
pnpm test --run  # 单次运行
pnpm test --ui   # 使用 Vitest UI
```

测试环境为 `jsdom`，配置见 `vitest.config.ts`。

## 📦 构建与部署

- Node 部署产物：`.output/public`（静态资源）与 `.output/server`（Nitro `node` preset）
- Vercel 部署使用 Nitro `vercel` preset，产物输出到 `.vercel/output`
- 生产构建会移除 `console` / `debugger`，并注入版本号与 Git SHA
- Vercel 项目使用 **Nitro** Framework Preset；API 路由放在 `server/routes/api/`（Vercel 不支持 Nitro 顶层 `api/` 路由）

## 🔄 代码规范与提交

- **Lint**：ESLint 10 + `@antfu/eslint-config` + UnoCSS 插件
- **类型**：TypeScript 严格模式；类型定义使用 `type` 而非 `interface`
- **Vue**：Composition API + `<script setup>`；组件名使用 PascalCase
- **提交**：commitlint + cz-git，提交前自动执行 `lint-staged` 与 `type:check`

```bash
pnpm cz
# feat / fix / docs / style / refactor / perf / test / build / ci / chore
```

## ❓ FAQ

**为什么只能使用 pnpm？**
`preinstall` 钩子通过 `only-allow pnpm` 限制，避免不同包管理器产生不一致的依赖树。

**端口被占用怎么办？**
修改 `config/index.ts` 中的 `DEV_PORT` / `SERVER_PORT`，并同步调整后端服务端口。

**如何新增一个页面？**
在 `src/pages` 下新建 `.vue` 文件并添加 `definePage` 即可，路由会自动生成；如需出现在顶部导航，在 `src/layouts/BaseLayout.vue` 的 `navs` 中追加一项。

**shadcn-vue 组件样式不生效？**
确认 `uno.config.ts` 中的 `presetShadcn` 与 `content.pipeline.include` 未被移除，并且项目根目录存在 `components.json`。

## 📄 License

[MIT](https://github.com/oiij/vue-starter/blob/main/LICENSE) © [oiij](https://github.com/oiij)

## 🔗 相关链接

- [Vue 3](https://vuejs.org/) · [Vite](https://vite.dev/) · [Vue Router](https://router.vuejs.org/) · [Pinia](https://pinia.vuejs.org/)
- [UnoCSS](https://unocss.dev/) · [Naive UI](https://www.naiveui.com/) · [shadcn-vue](https://www.shadcn-vue.com/) · [reka-ui](https://reka-ui.com/) · [beui-vue](https://beui.stickerwu.net/)
- [Vue I18n](https://vue-i18n.intlify.dev/) · [VueUse](https://vueuse.org/) · [Nitro](https://nitro.build/) · [Vitest](https://vitest.dev/)
