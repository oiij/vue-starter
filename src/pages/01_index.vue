<script setup lang='ts'>
import { toast } from '@yusufceng1z/ding'
import { useRequest } from 'vue-hooks-plus'
import Foo from '~/components/Foo'
import { post } from '~/utils/http'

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
const { data } = useRequest(() => post('/hello'), {
  debugKey: 'hello',
})
</script>

<template>
  <div class="flex-col-center gap-10 wh-full">
    <span>Hello!</span>
    <span>{{ data }}</span>
    <Foo />
    <button @click="() => toast.success('hello')">
      点击我
    </button>
  </div>
</template>

<style scoped lang='less'>

</style>
