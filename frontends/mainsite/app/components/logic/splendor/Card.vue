<template>
  <div :class="selectedTheme" class="group bg-yellow-100 relative w-50 h-80 rounded-xl p-10 cursor-pointer hover:scale-105 transition-all ease-in-out duration-200" @click="() => { cardSelection.selectCard(card) }">
    {{ cardSelection.currentSelection }}
    <div>
      <u-popover>
        <u-badge class="hidden group-hover:block absolute top-2 right-2" variant="outline" color="primary" icon="lucide:circle-help" />
        <template #content>
          <div class="p-10 w-100 h-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates saepe animi dolorum dolorem fugit assumenda nemo? Quod veritatis nemo impedit, nostrum assumenda aut aspernatur, aliquam reiciendis consectetur nisi ut tempora.
          </div>
        </template>
      </u-popover>
    </div>
    
    <div v-show="withActions && card.selected" id="actions" class="absolute top-5/12 left-2/12 flex flex-col items-center gap-2">
      <u-button icon="lucide:dollar" size="xl" class="rounded-full w-full">
        Buy
      </u-button>

      <u-button icon="lucide:bag" size="xl" class="rounded-full w-full">
        Reserve
      </u-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSplendorGame, type SplendorCard } from '~/composables/splendor'

const { card, rowIdx, columnIdx, withActions = false } = defineProps<{
  card: SplendorCard,
  rowIdx: number
  columnIdx: number
  withActions?: boolean
}>()

const { cardSelection } = useSplendorGame()
// const isSelected = ref(false)
// const selectCard = useToggle(isSelected)

const selectedTheme = computed(() => {
  return [
    card.selected ? 'border-3' : 'border-0',
    {
      'border-yellow-600/60': card.selected
    }
  ]
})

</script>
