<template>
  <div id="effect-card" class="h-70 w-40 rounded-2xl bg-red-100 cursor-pointer hover:-translate-y-3 transition-all ease-in-out duration-300 overflow-hidden">
    <u-popover>
      <div class="grid grid-rows-2 w-full h-full">
        <div class="p-2 relative">
          <div class="absolute top-0 left-0 p-3 space-y-1">
            <card-imperium-resource v-show="card.cost.spice > 0" attribute-type="spice">
              {{ card.cost.spice }}
            </card-imperium-resource>
            <card-imperium-resource v-show="card.cost.influence > 0" attribute-type="influence">
              {{ card.cost.influence }}
            </card-imperium-resource>
            <card-imperium-resource v-show="card.cost.water > 0" attribute-type="water">
              {{ card.cost.water }}
            </card-imperium-resource>
            <card-imperium-resource v-show="card.cost.solari > 0" attribute-type="solari">
              {{ card.cost.solari }}
            </card-imperium-resource>
          </div>

          <div class="absolute top-0 right-0 p-3 space-y-1">
            <card-imperium-attributes v-show="card.bonuses.combat > 0" attribute-type="combat">
              {{ card.bonuses.combat }}
            </card-imperium-attributes>
            <card-imperium-attributes v-show="card.bonuses.influence > 0" attribute-type="influence">
              {{ card.bonuses.influence }}
            </card-imperium-attributes>
          </div>
        </div>

        <div class="bg-slate-500 p-2 h-full">
          <p class="text-sm font-bold">
            {{ card.name }}
          </p>
          <p class="text-sm font-light">
            {{ card.passive_power_en }}
          </p>
        </div>
      </div>

      <template #content>
        <div class="p-10">
          <p class="font-bold">
            {{ card.name }}
          </p>
        </div>
      </template>
    </u-popover>
  </div>
</template>

<script setup lang="ts">
const { card } = defineProps<{ card: ImperiumCard }>()
</script>
