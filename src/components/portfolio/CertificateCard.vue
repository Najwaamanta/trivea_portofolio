<template>
  <article
    class="group relative rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 hover:border-pink-400/45 shadow-[0_14px_40px_rgba(0,0,0,0.55)] hover:shadow-[0_18px_45px_rgba(236,72,153,0.18)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
  >
    <!-- Top Section: Category + Mini Certificate Visual Preview -->
    <div class="p-4 pb-3 space-y-3 bg-gradient-to-b from-[#0c132d]/80 to-transparent">
      <div class="flex items-center justify-between gap-2">
        <span
          class="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-[#0b132b] border border-slate-700/80 text-pink-200 truncate"
        >
          {{ certificate.category }}
        </span>
        <span
          v-if="certificate.fileUrl"
          class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-semibold bg-rose-500/15 border border-rose-400/35 text-rose-200 shrink-0"
          title="Dokumen PDF tersedia"
        >
          <FileText class="w-3 h-3" />
          <span>PDF</span>
        </span>
      </div>

      <!-- Certificate Image Preview (When File Image Available) -->
      <div
        v-if="certificate.image"
        class="relative w-full h-[185px] rounded-xl bg-[#050918] border border-slate-800/90 overflow-hidden select-none cursor-pointer"
        @click="$emit('preview', certificate)"
      >
        <img
          :src="certificate.image"
          :alt="`${certificate.title} — ${certificate.recipientName}`"
          draggable="false"
          class="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
        />
      </div>

      <!-- Fallback Official Dark Cosmic Certificate Preview Card -->
      <div
        v-else
        class="relative w-full h-[185px] rounded-xl bg-[#050918] border border-slate-800/90 overflow-hidden p-3.5 flex flex-col justify-between select-none"
      >
        <div
          class="pointer-events-none absolute inset-0 opacity-30"
          style="background-image: radial-gradient(circle at 85% 15%, rgba(236,72,153,0.32), transparent 55%), radial-gradient(circle at 15% 85%, rgba(56,189,248,0.28), transparent 55%);"
        ></div>
        <div class="pointer-events-none absolute inset-2 rounded-lg border border-sky-400/15"></div>

        <!-- Top Seal Row -->
        <div class="relative z-10 flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <div
              class="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400/25 via-indigo-500/25 to-pink-500/25 border border-sky-400/40 flex items-center justify-center text-sky-300"
            >
              <Award class="w-4 h-4" />
            </div>
            <div>
              <div class="text-[8px] font-mono uppercase tracking-[0.2em] text-sky-300">
                OFFICIAL CREDENTIAL
              </div>
              <div class="text-[8.5px] font-mono text-slate-400">
                {{ certificate.credentialCode }}
              </div>
            </div>
          </div>
          <span
            class="px-2 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-[8.5px] font-mono text-slate-300"
          >
            {{ certificate.year }}
          </span>
        </div>

        <!-- Center Document Title & Recipient -->
        <div class="relative z-10 text-center px-2 space-y-1">
          <div class="text-[11px] font-display font-bold text-white leading-tight line-clamp-2">
            {{ certificate.title }}
          </div>
          <div
            class="text-[11px] font-bold bg-gradient-to-r from-sky-300 via-indigo-200 to-pink-300 bg-clip-text text-transparent truncate"
          >
            {{ certificate.recipientName }}
          </div>
        </div>

        <!-- Bottom Verification Strip -->
        <div class="relative z-10 flex items-center justify-between text-[8px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
          <span>NIM {{ certificate.recipientNim }}</span>
          <span class="text-emerald-400 flex items-center gap-1">
            <BadgeCheck class="w-3 h-3" /> VERIFIED
          </span>
        </div>
      </div>
    </div>

    <!-- Middle Content -->
    <div class="px-5 pb-5 pt-1 flex-1 flex flex-col justify-between gap-4">
      <div class="space-y-3">
        <!-- Emerald Verification Pill -->
        <div
          class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10.5px] font-mono text-emerald-300"
        >
          <BadgeCheck class="w-3 h-3 shrink-0" />
          <span class="truncate">{{ certificate.highlight }}</span>
        </div>

        <!-- Title & Issuer -->
        <div>
          <h3 class="font-display font-bold text-base sm:text-lg text-white leading-snug group-hover:text-pink-300 transition">
            {{ certificate.title }}
          </h3>
          <p class="text-xs font-medium text-sky-300/90 mt-0.5">
            {{ certificate.issuer }}
          </p>
        </div>

        <!-- Description -->
        <p class="text-xs text-slate-400 leading-relaxed line-clamp-3">
          {{ certificate.description }}
        </p>

        <!-- Tags -->
        <div class="flex flex-wrap gap-1.5 pt-0.5">
          <span
            v-for="tag in certificate.tags"
            :key="tag"
            class="px-2.5 py-1 rounded-md bg-[#0b132b] border border-slate-800 text-[10px] font-mono text-slate-300"
          >
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- Footer: Recipient Info & Detail Button -->
      <div class="space-y-3 pt-3 border-t border-slate-800/80">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-[9.5px] font-mono uppercase tracking-wider text-slate-500">
              PENERIMA SERTIFIKAT
            </div>
            <div class="text-xs font-semibold text-white truncate mt-0.5">
              {{ certificate.recipientName }}
            </div>
          </div>
          <span
            class="px-2 py-0.5 rounded-md bg-slate-900 border border-sky-500/30 text-[10px] font-mono font-bold text-sky-300 shrink-0"
          >
            Anggota {{ certificate.recipientBadge }}
          </span>
        </div>

        <button
          type="button"
          class="w-full py-2.5 px-3.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 shadow-md shadow-blue-600/20 hover:brightness-110 active:scale-[0.98] flex items-center justify-center gap-1.5 transition"
          @click="$emit('preview', certificate)"
        >
          <span>Lihat Detail Sertifikat</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { Award, BadgeCheck, ArrowUpRight, FileText } from 'lucide-vue-next'

defineProps({
  certificate: {
    type: Object,
    required: true
  }
})

defineEmits(['preview'])
</script>
