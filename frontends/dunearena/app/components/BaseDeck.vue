<template>
  <div id="effect-card" class="h-60 w-40 rounded-2xl p-10 bg-red-100">
    Deck {{ cards.length }}
  </div>
</template>

<script setup lang="ts">
const { cards } = useImperiumDeck()
</script>
