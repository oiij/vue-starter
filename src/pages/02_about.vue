<script setup lang='ts'>
import README from '../../README.md'

defineOptions({

})
definePage({
  meta: {
    layout: 'default',
    title: 'ABOUT',
    icon: 'i-mage-information-circle',
  },
})
</script>

<template>
  <div class="mx-auto p-6 max-w-4xl md:p-10">
    <README />
  </div>
</template>

<style scoped lang='less'>

</style>
