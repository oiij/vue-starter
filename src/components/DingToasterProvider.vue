<script setup lang='ts'>
import { mountToaster, toast } from '@yusufceng1z/ding'

const { isDark } = storeToRefs(useAppStore())
const toasterRef = shallowRef<() => void>()
onMounted(() => {
  toasterRef.value = mountToaster()
})
watchEffect(() => {
  toast.configure({
    theme: isDark.value ? 'dark' : 'light',
  })
})
onUnmounted(() => {
  toasterRef.value?.()
})
</script>

<template>
  <div />
</template>

<style scoped>

</style>
