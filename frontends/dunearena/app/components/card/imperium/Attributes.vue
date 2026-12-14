<template>
  <div :class="color" class="rounded-full flex items-center justify-center text-sm text-white h-8 w-8">
    <slot />
  </div>
</template>

<script lang="ts" setup>
const { attributeType = 'combat' } = defineProps<{ attributeType?: 'combat' | 'influence' }>()
const color = computed(() => {
  return {
    'bg-amber-500': attributeType === 'combat',
    'bg-blue-500': attributeType === 'influence'
  }
})
</script>
