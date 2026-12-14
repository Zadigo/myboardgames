<template>
  <div ref="playerHandEl" :class="{ '-bottom-50': !isHovered, 'bottom-5': isHovered }" class="h-auto flex justify-center fixed left-0 translate-x-1/2 shadow-2xl rounded-2xl bg-slate-100">
    <div class="grid grid-cols-4 p-10 gap-4">
      <!-- <card-imperium-body v-for="i in 4" :key="i" /> -->
    </div>
  </div>
</template>

<script setup lang="ts">
const maskHand = ref<boolean>(false)
const isHovered = ref<boolean>(false)
const el = useTemplateRef('playerHandEl')
if (el) {
  // onClickOutside(el, () => {
  //   maskHand.value = true
  // })

  const _isHovered = useElementHover(el, {
    delayEnter: 200
  })

  syncRef(_isHovered, isHovered, { direction: 'ltr' })
}
</script>
