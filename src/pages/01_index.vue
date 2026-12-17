<script setup lang='ts'>
import { toast } from '@yusufceng1z/ding'
import MagneticButton from '~/components/beui/actions/MagneticButton.vue'
import ButtonBase from '~/components/beui/ButtonBase.vue'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { get } from '~/utils/http'
import { APP_DESCRIPTION, APP_NAME } from '../../config'

defineOptions({

})
definePage({
  meta: {
    layout: 'default',
    title: 'HOME',
    icon: 'svg:icon-home',
  },
})
useHead({
  title: '首页',
})

const { t } = useI18n()
const { isDark, colorMode, language } = storeToRefs(useAppStore())

type ApiInfo = {
  ip: string
  city: string
}

const apiInfo = shallowRef<ApiInfo | null>(null)
const apiStatus = shallowRef<'loading' | 'success' | 'error'>('loading')
const apiError = shallowRef('')

async function loadApiInfo() {
  apiStatus.value = 'loading'
  apiError.value = ''

  try {
    apiInfo.value = await get<ApiInfo>('/hello')
    apiStatus.value = 'success'
  }
  catch (error) {
    apiStatus.value = 'error'
    apiError.value = error instanceof Error && error.message
      ? error.message
      : t('HOME.api.error')
  }
}

onMounted(() => {
  void loadApiInfo()
})

function toggleDark() {
  isDark.value = !isDark.value
}

const languageOptions = computed(() => [
  {
    label: t('GLOBAL.auto-language'),
    value: 'auto',
  },
  {
    label: t('GLOBAL.zh-CN'),
    value: 'zh-CN',
  },
  {
    label: t('GLOBAL.en-US'),
    value: 'en-US',
  },
])
const colorModeOptions = computed(() => [
  {
    label: t('GLOBAL.auto-mode'),
    value: 'auto',
  },
  {
    label: t('GLOBAL.light-mode'),
    value: 'light',
  },
  {
    label: t('GLOBAL.dark-mode'),
    value: 'dark',
  },
])

const features = [
  {
    tag: 'ROUTER',
    title: '文件路由与布局',
    description: 'src/pages 自动生成路由，definePage 声明布局、菜单图标与页面缓存。',
  },
  {
    tag: 'DX',
    title: '自动导入',
    description: 'Vue、VueUse、Pinia、组件与组合式函数均无需手动 import。',
  },
  {
    tag: 'UI',
    title: '多套 UI 方案',
    description: 'Naive UI、shadcn-vue 与 beui-vue 动效组件，兼顾企业级与个性化场景。',
  },
  {
    tag: 'STYLE',
    title: 'UnoCSS 与主题',
    description: 'Tailwind 兼容原子类、常用 shortcuts、暗色模式与 CSS 变量主题开箱即用。',
  },
]

const commands = ['pnpm install', 'pnpm dev', 'pnpm build']
</script>

<template>
  <div class="mx-auto p-6 flex-col gap-6 max-w-5xl">
    <header class="flex-col gap-3">
      <div class="flex flex-wrap gap-3 items-center">
        <h1 class="text-3xl font-bold">
          {{ APP_NAME }}
        </h1>
        <Badge variant="secondary">
          Vue 3.5
        </Badge>
      </div>
      <p class="text-muted-foreground">
        {{ APP_DESCRIPTION }}
      </p>
    </header>

    <Card>
      <CardHeader>
        <div class="flex flex-wrap gap-3 items-center justify-between">
          <div class="flex-col gap-1">
            <CardTitle>{{ t('HOME.api.title') }}</CardTitle>
            <CardDescription>{{ t('HOME.api.description') }}</CardDescription>
          </div>
          <Badge :variant="apiStatus === 'error' ? 'destructive' : apiStatus === 'success' ? 'default' : 'secondary'">
            {{ t(`HOME.api.${apiStatus}`) }}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div v-if="apiStatus === 'success' && apiInfo" class="gap-4 grid sm:grid-cols-2">
          <div class="flex-col gap-1">
            <span class="text-sm text-muted-foreground">{{ t('HOME.api.ip') }}</span>
            <span class="font-mono">{{ apiInfo.ip }}</span>
          </div>
          <div class="flex-col gap-1">
            <span class="text-sm text-muted-foreground">{{ t('HOME.api.city') }}</span>
            <span>{{ apiInfo.city }}</span>
          </div>
        </div>
        <div v-else class="flex flex-wrap gap-3 items-center" aria-live="polite">
          <p class="text-sm text-muted-foreground">
            {{ apiStatus === 'error' ? apiError : t('HOME.api.loading') }}
          </p>
          <Button v-if="apiStatus === 'error'" variant="outline" size="sm" @click="loadApiInfo">
            {{ t('HOME.api.retry') }}
          </Button>
        </div>
      </CardContent>
    </Card>

    <div class="gap-4 grid sm:grid-cols-2">
      <Card v-for="feature in features" :key="feature.tag">
        <CardHeader>
          <Badge variant="outline" class="mb-1">
            {{ feature.tag }}
          </Badge>
          <CardTitle>{{ feature.title }}</CardTitle>
          <CardDescription>{{ feature.description }}</CardDescription>
        </CardHeader>
      </Card>
    </div>

    <div class="gap-4 grid md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>快速开始</CardTitle>
          <CardDescription>三条命令即可启动开发。</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="text-sm font-mono p-4 rounded-md bg-muted flex-col gap-2">
            <div v-for="command in commands" :key="command" class="flex gap-2 items-center">
              <span class="text-muted-foreground">$</span>
              <span>{{ command }}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>主题与语言</CardTitle>
          <CardDescription>由 Pinia store 驱动，状态自动持久化。</CardDescription>
        </CardHeader>
        <CardContent class="flex-col gap-3">
          <div class="flex flex-wrap gap-3 items-center">
            <span class="text-sm text-muted-foreground w-16">语言</span>
            <NSelect v-model:value="language" :options="languageOptions" class="w-44!" />
          </div>
          <div class="flex flex-wrap gap-3 items-center">
            <span class="text-sm text-muted-foreground w-16">模式</span>
            <NSelect v-model:value="colorMode" :options="colorModeOptions" class="w-44!" />
          </div>
          <div class="flex flex-wrap gap-2 items-center">
            <Button variant="outline" size="sm" @click="toggleDark">
              切换暗色
            </Button>
            <Button variant="secondary" size="sm" @click="toast.success('Hello shadcn-vue!')">
              显示通知
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card>
      <CardHeader>
        <div class="flex flex-wrap gap-2 items-center">
          <CardTitle>beui-vue 动画组件</CardTitle>
          <Badge variant="outline">
            Motion
          </Badge>
        </div>
        <CardDescription>基于 motion-v 的动效组件，兼容 shadcn-vue 主题与暗色模式。</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-3 items-center">
        <MagneticButton ripple @click="toast.success('MagneticButton')">
          磁吸按钮
        </MagneticButton>
        <ButtonBase variant="outline" @click="toast.info('ButtonBase')">
          ButtonBase
        </ButtonBase>
      </CardContent>
    </Card>

    <footer class="text-xs text-muted-foreground flex flex-wrap gap-3 items-center justify-between">
      <span>Vue 3 · Vite · UnoCSS · Naive UI · shadcn-vue · beui-vue</span>
      <Button variant="link" size="sm" @click="toast.info('在 src/pages 中新增页面即可扩展路由')">
        如何扩展？
      </Button>
    </footer>
  </div>
</template>

<style scoped lang='less'>

</style>
