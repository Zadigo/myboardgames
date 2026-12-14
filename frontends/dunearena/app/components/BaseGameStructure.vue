<template>
  <section id="structure" class="space-y-5 relative">
    <div class="grid grid-rows-2 grid-cols-12">
      <div id="imperium" class="col-span-12">
        <div class="flex justify-between p-10 gap-4 bg-slate-100 rounded-2xl">
          <lazy-base-deck hydrate-on-idle />
          <div class="flex justify-start gap-4">
            <base-card v-for="i in 4" :key="i" />
          </div>
        </div>
      </div>

      <div id="combat" class="rounded-2xl bg-blue-300 w-full col-span-12 relative">
        <div class="grid grid-cols-12 gap-2">
          <div class="p-5 col-span-2 flex flex-col items-center gap-2 bg-black">
            <base-effect-card />
            <base-effect-card />
          </div>
          
          <div class="col-span-4 bg-amber-50">
            <div class="flex gap-2 h-full items-center justify-center">
              <base-card />
              <base-card />
            </div>
          </div>
          
          <div class="col-span-6 bg-green-100">
            <lazy-influence-zone />
          </div>
        </div>
      </div>
    </div>

    <!-- Hand -->
    <lazy-player-hand />
  </section>
</template>
