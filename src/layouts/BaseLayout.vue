<script setup lang='ts'>
import { Button, buttonVariants } from '~/components/ui/button'
import { APP_NAME } from '../../config'

const route = useRoute()
const { t } = useI18n()
const { isDark } = storeToRefs(useAppStore())

const navs = [
  { path: '/', label: 'HOME' },
  { path: '/about', label: 'ABOUT' },
  { path: '/setting', label: 'SETTING' },
]

function toggleDark() {
  isDark.value = !isDark.value
}
</script>

<template>
  <div class="text-foreground bg-background flex-col wh-full">
    <header class="px-4 py-3 border-b bg-background/80 flex flex-wrap gap-3 items-center top-0 justify-between sticky z-10 backdrop-blur md:px-6">
      <RouterLink to="/" class="text-lg font-semibold">
        {{ APP_NAME }}
      </RouterLink>

      <nav class="flex gap-1 items-center overflow-x-auto">
        <RouterLink
          v-for="nav in navs"
          :key="nav.path"
          :to="nav.path"
          :class="buttonVariants({ variant: route.path === nav.path ? 'secondary' : 'ghost', size: 'sm' })"
        >
          {{ t(`GLOBAL.MENU.${nav.label}`, nav.label) }}
        </RouterLink>
      </nav>

      <Button variant="outline" size="sm" @click="toggleDark">
        {{ isDark ? t('GLOBAL.light-mode') : t('GLOBAL.dark-mode') }}
      </Button>
    </header>

    <main class="flex-1 min-h-0 overflow-y-auto">
      <slot />
    </main>
  </div>
</template>

<style scoped lang='less'>

</style>
