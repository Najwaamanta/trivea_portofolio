<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="item"
        class="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-hidden overscroll-none"
        role="dialog"
        aria-modal="true"
        @click.self="$emit('close')"
      >
        <div
          class="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-[#070b1d] border border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.9)] overflow-hidden"
          @click.stop
        >
          <div class="h-1 w-full shrink-0 bg-gradient-to-r from-sky-400 via-indigo-500 to-pink-500"></div>

          <button
            type="button"
            aria-label="Tutup detail"
            class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition"
            @click="$emit('close')"
          >
            <X class="w-4 h-4" />
          </button>

          <div class="flex-1 overflow-y-auto overscroll-contain">
            <!-- Project Preview Modal -->
            <div v-if="type === 'project'" class="p-6 sm:p-8 space-y-5">
            <div class="flex flex-wrap items-center gap-2 pr-10">
              <span class="px-3 py-1 rounded-full text-[11px] font-mono bg-[#0b132b] border border-sky-500/30 text-sky-300">
                {{ item.category }}
              </span>
              <span class="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                {{ item.highlight }}
              </span>
            </div>

            <ProjectMockupPreview :image="item.image" :title="item.title" size="lg" />

            <div>
              <h3 class="font-display font-black text-2xl sm:text-3xl text-white">
                {{ item.title }}
              </h3>
              <p class="text-sm font-semibold bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent mt-1">
                {{ item.subtitle }}
              </p>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mt-3">
                {{ item.description }}
              </p>
            </div>

            <div class="space-y-2">
              <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                TEKNOLOGI YANG DIGUNAKAN
              </div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in item.techStack"
                  :key="tech"
                  class="px-3 py-1 rounded-lg bg-[#0b132b] border border-slate-800 text-xs font-mono text-sky-200"
                >
                  {{ tech }}
                </span>
              </div>
            </div>

            <div class="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div class="text-xs font-mono text-slate-400">
                Kontributor: <span class="text-white">Anggota {{ item.contributors?.join(' · ') }}</span>
              </div>
              <a
                :href="item.githubUrl || (isUiUxDesign ? 'https://www.figma.com' : 'https://github.com')"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-xs font-bold text-white flex items-center gap-2 hover:brightness-110 transition"
              >
                <ExternalLink v-if="isUiUxDesign" class="w-4 h-4" />
                <Github v-else class="w-4 h-4" />
                <span>{{ isUiUxDesign ? 'Lihat Prototype' : 'Lihat Repository GitHub' }}</span>
              </a>
            </div>
          </div>

          <!-- Certificate Preview Modal -->
          <div v-else class="p-6 sm:p-8 space-y-5">
            <div class="flex flex-wrap items-center gap-2 pr-10">
              <span class="px-3 py-1 rounded-full text-[11px] font-mono bg-[#0b132b] border border-pink-500/30 text-pink-300">
                {{ item.category }}
              </span>
              <span class="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-1">
                <BadgeCheck class="w-3.5 h-3.5" /> Terverifikasi
              </span>
            </div>

            <!-- Actual Certificate Image Preview (When File Image Available) -->
            <div
              v-if="item.image"
              class="relative rounded-2xl bg-[#040816] border border-slate-700/80 overflow-hidden p-2 sm:p-3 flex items-center justify-center"
            >
              <img
                :src="item.image"
                :alt="`${item.title} — ${item.recipientName}`"
                draggable="false"
                class="w-full max-h-[380px] object-contain rounded-xl"
              />
            </div>

            <!-- Fallback Official Framed Certificate Card -->
            <div v-else class="relative rounded-2xl bg-[#040816] border border-sky-400/30 p-6 sm:p-8 text-center space-y-3 overflow-hidden">
              <div
                class="pointer-events-none absolute inset-0 opacity-30"
                style="background-image: radial-gradient(circle at 20% 20%, rgba(56,189,248,0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(236,72,153,0.35), transparent 50%);"
              ></div>
              <div class="relative z-10 w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400/20 to-pink-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 mx-auto">
                <Award class="w-6 h-6" />
              </div>
              <div class="relative z-10 text-[10px] font-mono uppercase tracking-[0.28em] text-sky-300">
                {{ item.issuer }}
              </div>
              <h3 class="relative z-10 font-display font-black text-xl sm:text-2xl text-white">
                {{ item.title }}
              </h3>
              <p class="relative z-10 text-xs text-slate-400">Diberikan kepada:</p>
              <div class="relative z-10 font-display font-bold text-lg sm:text-xl bg-gradient-to-r from-sky-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent">
                {{ item.recipientName }}
              </div>
              <div class="relative z-10 text-xs font-mono text-slate-400">
                NIM: {{ item.recipientNim }} • Anggota {{ item.recipientBadge }} • Tahun {{ item.year }}
              </div>
              <div class="relative z-10 inline-block px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-[11px] font-mono text-slate-300">
                Credential ID: {{ item.credentialCode }}
              </div>
            </div>

            <div v-if="item.image" class="space-y-1">
              <h3 class="font-display font-black text-xl sm:text-2xl text-white">
                {{ item.title }}
              </h3>
              <p class="text-xs sm:text-sm font-semibold bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent">
                {{ item.recipientName }} ({{ item.recipientNim }}) — {{ item.issuer }}
              </p>
              <p class="text-[11px] font-mono text-slate-400">
                Credential ID: {{ item.credentialCode }} • Tahun {{ item.year }}
              </p>
            </div>

            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {{ item.description }}
            </p>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="px-3 py-1 rounded-lg bg-[#0b132b] border border-slate-800 text-xs font-mono text-sky-200"
                >
                  {{ tag }}
                </span>
              </div>

              <a
                v-if="item.fileUrl"
                :href="item.fileUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-xs font-bold text-white flex items-center gap-2 hover:brightness-110 transition shrink-0"
              >
                <FileText class="w-4 h-4" />
                <span>Buka File PDF</span>
              </a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { X, Github, ExternalLink, Award, BadgeCheck, FileText } from 'lucide-vue-next'
import ProjectMockupPreview from '@/components/portfolio/ProjectMockupPreview.vue'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const props = defineProps({
  item: {
    type: Object,
    default: null
  },
  type: {
    type: String,
    default: 'project' // 'project' | 'certificate'
  }
})

const emit = defineEmits(['close'])

const isUiUxDesign = computed(() => props.item?.category === 'UI/UX Design')

useBodyScrollLock(() => Boolean(props.item))

function handleKeydown(e) {
  if (e.key === 'Escape' && props.item) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>
