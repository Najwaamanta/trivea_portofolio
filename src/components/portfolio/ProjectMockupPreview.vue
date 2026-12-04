<template>
  <div
    :class="[
      'relative w-full rounded-xl bg-[#050918] border border-slate-800/90 overflow-hidden select-none',
      size === 'lg' ? 'h-[220px] sm:h-[310px]' : 'h-[185px]'
    ]"
  >
    <!-- Actual Project Screenshot Image -->
    <img
      v-if="image"
      :src="image"
      :alt="title"
      draggable="false"
      :class="[
        'w-full h-full transition-transform duration-500',
        size === 'lg'
          ? 'object-contain bg-[#050918]'
          : 'object-cover object-top group-hover:scale-[1.04]'
      ]"
    />

    <!-- Minimal Fallback for Custom Added Projects Without Image -->
    <div
      v-else
      class="relative w-full h-full p-4 flex flex-col justify-between"
    >
      <div
        class="pointer-events-none absolute inset-0 opacity-25"
        style="background-image: radial-gradient(circle at 80% 20%, rgba(56,189,248,0.28), transparent 55%), radial-gradient(circle at 20% 85%, rgba(236,72,153,0.22), transparent 55%);"
      ></div>
      <div class="relative z-10 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 truncate">
        {{ title }}
      </div>
      <div class="relative z-10 grid grid-cols-3 gap-2">
        <div class="h-14 rounded-lg bg-gradient-to-br from-sky-500/20 to-blue-600/10 border border-sky-400/25"></div>
        <div class="h-14 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-600/10 border border-indigo-400/25"></div>
        <div class="h-14 rounded-lg bg-gradient-to-br from-pink-500/20 to-rose-600/10 border border-pink-400/25"></div>
      </div>
      <div class="relative z-10 h-1.5 w-2/3 rounded-full bg-gradient-to-r from-sky-400 to-pink-500"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  image: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: 'TRIVÉA PROJECT'
  },
  size: {
    type: String,
    default: 'sm' // 'sm' | 'lg'
  }
})
</script>
