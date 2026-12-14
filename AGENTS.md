# AGENTS.md

> 本文件是项目面向 AI Agent 的**单一事实源**。

## Project Overview

- **Project**: Vue Starter — Vue 3 快速启动模板（SPA / PWA）
- **Stack**: Vue 3.5 · TypeScript 6 · Vite 8（Rolldown）· Pinia 4 · Vue Router 5 · Nitro 3
- **UI**: Naive UI 2 · shadcn-vue（reka-ui）· beui-vue（registry 源码 + motion-v）
- **Styling**: UnoCSS 66（Wind4，非 Tailwind）· Less 可用
- **Testing**: Vitest 5 + @vue/test-utils + jsdom
- **Package Manager**: pnpm only（`preinstall` 通过 `only-allow pnpm` 强制）

## Commands

```bash
pnpm dev          # Vite 开发服务器，端口 5678，/api 代理到 127.0.0.1:5633
pnpm build        # vue-tsc --noEmit && vite build
pnpm analyze      # 构建并生成包体积分析报告（.output/public/stats.html）
pnpm preview      # 预览构建产物
pnpm lint         # ESLint
pnpm lint:fix     # ESLint 自动修复
pnpm type:check   # vue-tsc --noEmit
pnpm test         # Vitest watch 模式
pnpm test --run   # 单次运行测试
pnpm cz           # czg 交互式提交
pnpm commit       # pull + add + cz + push
pnpm release      # pull + build
pnpm update:deps  # taze 更新依赖
```

Git 钩子：pre-commit 自动执行 `pnpm lint-staged && pnpm type:check`。

## Verification Workflow

按顺序执行：

1. `pnpm lint:fix`
2. `pnpm type:check`
3. `pnpm test --run`（涉及逻辑改动时）
4. `pnpm build`（涉及构建、路由、插件或依赖时）

## Project Structure

```text
src/
  assets/          # 全局样式、图标、字体
  components/      # 全局组件（自动导入）
    ui/            # shadcn-vue 组件（CLI 生成，ESLint 忽略）
    beui/          # beui-vue 动效组件（registry 复制，ESLint 忽略）
  composables/     # 组合式函数（自动导入）
  layouts/         # default.vue / blank.vue / BaseLayout.vue
  locales/         # zh-CN.json / en-US.json
  modules/         # 应用模块注册（useModules）
  pages/           # 文件路由（01_index.vue → /，02_about.vue → /about）
  stores/          # Pinia stores（自动导入）
  test/            # Vitest 测试
  utils/           # http、render-icon 等工具
  App.vue          # 根组件
  main.ts          # 应用入口（createApp → useModules → mount）
config/            # DEV_PORT、SERVER_PORT、DEV_PROXY、APP_NAME 等常量
plugins/           # Vite 插件配置（统一从 plugins/index.ts 导出）
server/api/        # Nitro API 路由（hello.ts → /api/hello）
nitro.config.ts    # Nitro 配置（serverDir: ./server，preset: node）
vite.config.ts     # Vite 配置
uno.config.ts      # UnoCSS 配置（Wind4 + shadcn preset）
```

## Runtime Architecture

- `src/main.ts` 创建应用并调用 `useModules(app)`；模块顺序在 `src/modules/index.ts` 中定义：directives → i18n → autoI18n → notivue → pinia → router → autoRouter → routerScroller → head。
- 路由使用 **hash 模式**（`createWebHashHistory`），由 `vue-router/vite` 生成 `vue-router/auto-routes`，再由 `@oiij/auto-router` 注入元数据。
- 布局由 `vite-plugin-vue-layouts` 提供，页面通过 `definePage({ meta: { layout: 'default' } })` 指定。
- `default.vue` 使用 `BaseLayout`（顶部导航 + 内容区）；`blank.vue` 仅渲染 `RouterEntry`。
- 顶部导航在 `src/layouts/BaseLayout.vue` 的 `navs` 数组中**手动维护**，新增页面如需出现在导航中，需同步添加。
- 主题通过 `<html class="dark">` 切换；shadcn-vue 与 beui-vue 均跟随 `.dark`。

## Auto-Imports

配置见 `plugins/auto-import.ts` 与 `plugins/components.ts`：

- **API**：`vue`、`vue-router`、`@vueuse/core`、`pinia`、`vue-i18n`、`@unhead/vue`、`await-to-js` 的 `to()`
- **目录**：`src/composables/*`、`src/stores/*` 的导出全局可用
- **组件**：`src/components/**/*.{vue,md}` + NaiveUiResolver + VueUseComponentsResolver + VueUseDirectiveResolver

不要为上述内容手写 import，构建时会自动解析。

## Coding Conventions

- **TypeScript**：使用 `type` 而非 `interface`（`ts/consistent-type-definitions`）。
- **Vue**：仅 Composition API + `<script setup lang="ts">`；组件使用 PascalCase。
- **路径别名**：`~` → `src/`。
- **格式化**：ESLint 负责格式化，不使用 Prettier。
- **严格选项**：基座 tsconfig 开启 `strict`、`noUnusedLocals`、`noUnusedParameters`、`noUncheckedIndexedAccess`、`noImplicitReturns`。
- **生成文件**：`auto-imports.d.ts`、`components.d.ts`、`typed-router.d.ts`、`svg-component.d.ts` 等自动生成，禁止手改。

## Routing & Pages

- 页面放在 `src/pages`，文件名中的数字前缀会被剥离：`01_index.vue` → `/`。
- 使用 `definePage` 声明布局、标题、图标、缓存与父子结构：

```ts
definePage({
  meta: {
    layout: 'default',
    title: 'HOME',
    icon: 'i-mage-home',
    keepAlive: true,
  },
})
```

- 需要嵌套菜单时可追加 `parent: { title: 'GROUP', icon: 'i-mage-dashboard-check' }`。
- 404 页面为 `src/pages/[...all].vue`。

## UI & Styling

### UnoCSS

- 使用 **UnoCSS Wind4**，不要引入 Tailwind 类写法之外的 Tailwind 依赖。
- 尺寸优先用预设工具类（`w-10`）；无预设时写 `size-10px`，不要写 `size-[10px]`。
- 颜色优先用主题色（`bg-primary`、`text-gray-500`）；无预设时写 `bg-#333`，不要写 `bg-[#333]`。
- 重复类名集合用 `<style scoped>` + `@apply`（已启用 `transformerDirectives`）。
- 已启用：`presetWind4`、`presetAttributify`、`presetIcons`、`presetTypography`、`presetWebFonts`、`presetExtra`、`presetScrollbar`、`oiijPreset`、`presetTheme`、`presetAnimations`、`presetShadcn`、`presetAnimateCSS`。
- 图标：`import Home from '~icons/mage/home'` 或 `<span class="i-mage-home" />`。
- 字体：DM Sans / DM Serif Display / DM Mono。

### 常用 oiijPreset Shortcuts

| Shortcut                                                      | 展开                                      |
| ------------------------------------------------------------- | ----------------------------------------- |
| `wh-full`                                                     | `w-full h-full`                           |
| `flex-center`                                                 | `flex justify-center items-center`        |
| `flex-col`                                                    | `flex flex-col`                           |
| `flex-col-center`                                             | `flex-col flex-center`                    |
| `flex-col-stretch`                                            | `flex-col items-stretch`                  |
| `flex-x-center`                                               | `flex justify-center`                     |
| `flex-y-center`                                               | `flex items-center`                       |
| `i-flex-center`                                               | `inline-flex justify-center items-center` |
| `i-flex-x-center`                                             | `inline-flex justify-center`              |
| `i-flex-y-center`                                             | `inline-flex items-center`                |
| `i-flex-col`                                                  | `inline-flex flex-col`                    |
| `i-flex-col-stretch`                                          | `i-flex-col items-stretch`                |
| `flex-1-hidden`                                               | `flex-1 overflow-hidden`                  |
| `absolute-lt` / `absolute-lb` / `absolute-rt` / `absolute-rb` | 对应方向定位                              |
| `absolute-tl` / `absolute-tr` / `absolute-bl` / `absolute-br` | 对应方向定位别名                          |
| `absolute-center`                                             | `absolute-lt flex-center wh-full`         |
| `absolute-full`                                               | `absolute inset-0`                        |
| `fixed-lt` / `fixed-lb` / `fixed-rt` / `fixed-rb`             | 对应方向定位                              |
| `fixed-tl` / `fixed-tr` / `fixed-bl` / `fixed-br`             | 对应方向定位别名                          |
| `fixed-center`                                                | `fixed-lt flex-center wh-full`            |
| `fixed-full`                                                  | `fixed inset-0`                           |
| `transition-base`                                             | `transition-all duration-300 ease-in-out` |
| `line-clamp-{n}`                                              | 自定义 line-clamp 规则                    |

### Naive UI

- 组件由 `NaiveUiResolver` 自动导入，无需手写 import。
- 使用 `<NConfigProviders>` 统一主题、语言与日期语言（见 `src/App.vue` 与 `@oiij/naive-ui`）。
- 主题状态由 `useAppStore()` 管理。

### shadcn-vue

- 新增组件：

```bash
pnpm dlx shadcn-vue@latest add button
```

- 生成到 `src/components/ui`，通过 `~/components/ui/button` 使用。
- 类名合并使用 `cn`；`src/lib/utils.ts` 保留兼容旧模板组件。
- `src/components/ui` 已在 ESLint 中忽略，保持 CLI 生成源码原样。

### beui-vue

- 通过 shadcn-vue registry 复制源码，不要安装 npm 包：

```bash
pnpm dlx shadcn-vue@latest add @beui-vue/button-base
pnpm dlx shadcn-vue@latest add @beui-vue/button-magnetic
```

- 组件位于 `src/components/beui`，保持目录完整（`core`、`sounds` 等共享文件）。
- 共享样式在 `src/assets/index.ts` 引入一次：`import '~/components/beui/styles.css'`。
- 该目录已在 ESLint 中忽略；复制来的组件已加 `@ts-nocheck`，避免 motion-v 重型类型拖慢 `vue-tsc`。重新执行 `add` 覆盖后需补回。

## State Management

- Pinia 已启用 `pinia-plugin-persistedstate` 与 `pinia-undo`。
- Store 放在 `src/stores`，自动导入；示例 `app-store.ts` 管理语言与颜色模式。
- 不要在组件内直接操作 `document.documentElement.classList`，统一走主题状态。

## Internationalization

- 翻译文件：`src/locales/zh-CN.json`、`src/locales/en-US.json`。
- 新增文案时同步补齐两种语言；菜单标题使用 `GLOBAL.MENU.*`。
- 使用 `useI18n()`，无需手动导入。

## Server (Nitro)

- API 路由放在 `server/api/`，文件路径即路由：`server/api/hello.ts` → `/api/hello`。
- Nitro 配置见 `nitro.config.ts`（`serverDir: './server'`，`preset: 'node'`）。
- 开发时 Vite 将 `/api` 代理到 `http://127.0.0.1:5633/`，代理配置在 `config/index.ts`。
- 需要 request 级能力时使用 Nitro/H3 的 `defineEventHandler`。

## Build & Deployment

- 构建产物：客户端输出到 `.output/public`，Nitro 服务端输出到 `.output`。
- PWA 由 `vite-plugin-pwa` 生成 Service Worker 并预缓存产物。
- 生产构建开启 sourcemap；依赖被拆分为 `vue`、`naive-ui`、`motion` 等稳定 chunk。
- `pnpm analyze` 才会启用 `vite-bundle-analyzer` 并生成 `stats.html`；普通构建不会包含分析报告。
- 不要提交 `.output`、`dist`、`stats.html` 等产物。

## Git & Commits

- 使用 Conventional Commits，提交类型：feat、fix、docs、style、refactor、perf、type、test、build、ci、revert、chore。
- 支持 scope：projects、components、hooks、utils、types、styles、deps、auth、release、other。
- 推荐 `pnpm cz` 交互式提交；`pnpm commit` 会执行 pull + add + cz + push。

## Agent Guardrails

- 不要修改 `node_modules`、`.output`、`dist` 或自动生成的 `.d.ts`。
- 不要给自动导入的 API / 组件 / store 写手动 import。
- 不要用 npm / yarn；始终使用 pnpm。
- 不要引入 Tailwind 或 Prettier。
- 不要直接编辑 `src/components/ui` 与 `src/components/beui` 的样式约定；它们属于 CLI/registry 管理的第三方源码。
- 修改页面导航时同时更新 `BaseLayout.vue` 的 `navs`。
- 改动完成后按 Verification Workflow 验证，不要只跑单一命令。

## Reference

- 技能库：`.agents/skills/` 与 `skills-lock.json`
- 产品说明：`README.md`
