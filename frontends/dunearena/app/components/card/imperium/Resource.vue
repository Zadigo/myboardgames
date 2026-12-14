<template>
  <div :class="color" class="rounded-full flex items-center justify-center text-sm text-white h-8 w-8">
    <slot />
  </div>
</template>

<script lang="ts" setup>
const { attributeType = 'spice' } = defineProps<{ attributeType?: Resources }>()
const color = computed(() => {
  return {
    'bg-amber-500': attributeType === 'spice',
    'bg-blue-500': attributeType === 'water',
    'bg-grey-500': attributeType === 'solari',
    'bg-green-500': attributeType === 'influence'
  }
})
</script>
