<template>
  <div id="effect-card" class="h-60 w-40 rounded-2xl bg-red-100 cursor-pointer hover:-translate-y-3 transition-all ease-in-out duration-300 overflow-hidden">
    <u-popover>
      <div class="grid grid-rows-2 w-full h-full">
        <div class="p-2 relative">
          <div class="absolute top-0 left-0 p-3 space-y-2">
            <div class="rounded-full bg-black flex items-center justify-center text-sm text-white h-8 w-8">10</div>
            <div class="rounded-full bg-black flex items-center justify-center text-sm text-white h-8 w-8">11</div>
          </div>

          <div class="absolute top-0 right-0 p-3">
            <div class="rounded-full bg-red-300 flex items-center justify-center text-sm text-white h-8 w-8">10</div>
          </div>
        </div>

        <div class="bg-slate-500 p-2 h-full">
          <p class="text-sm font-light">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
      </div>

      <template #content>
        Card details
      </template>
    </u-popover>
  </div>
</template>
