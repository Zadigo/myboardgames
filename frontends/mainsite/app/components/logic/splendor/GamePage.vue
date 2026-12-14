<template>
  <section id="splendor" class="h-screen px-20 space-y-2 mx-auto my-10">
    <div class="grid grid-cols-12 gap-4">
      <div class="col-span-12 p-10 bg-blue-200 rounded-xl">
        Top card
      </div>

      <div v-for="i in 4" :key="i" class="col-span-3 p-15 rounded-lg bg-blue-400">
        Royals
      </div>

      <div class="col-span-12">
        <div class="grid grid-cols-5 grid-rows-1 gap-Y-5">
          <div id="level-3" class="col-span-5 space-y-5">
            <div v-for="rowIdx in 3" :key="rowIdx" id="deck-level-1" class="px-5 py-10 bg-blue-200 rounded-xl flex justify-start space-x-5">
              <logic-splendor-card :card="{id: '1232', selected: false}" :row-idx="rowIdx" :column-idx="999" class="me-20" />
              <logic-splendor-card v-for="(card, colIdx) in cardSelection.cards(rowIdx)" :row-idx="rowIdx" :column-idx="colIdx" :key="card.id" :card="card" :with-actions="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useSplendorGame } from '~/composables/splendor'

const { cardSelection } = useSplendorGame()
</script>
