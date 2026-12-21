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
          class="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-[#070b1d] border border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.9)] overflow-clip"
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

          <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain">
            <!-- Project Preview Modal -->
            <div v-if="type === 'project'" class="p-6 sm:p-8 space-y-5">
              <div class="flex flex-wrap items-center gap-2 pr-10">
                <span class="px-3 py-1 rounded-full text-[11px] font-mono bg-[#0b132b] border border-sky-500/30 text-sky-300">
                  {{ item.category }}
                </span>
                <span class="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                  {{ item.highlight }}
                </span>
                <span
                  v-if="item.fileUrl"
                  class="px-3 py-1 rounded-full text-[11px] font-mono bg-rose-500/15 border border-rose-400/35 text-rose-200 flex items-center gap-1"
                >
                  <FileText class="w-3 h-3" /> PDF
                </span>
              </div>

              <!-- Show embedded PDF viewer when project has PDF and no cover image -->
              <div
                v-if="!item.image && pdfPreviewUrl"
                class="rounded-2xl bg-[#040816] border border-slate-700/80 overflow-hidden h-[300px] sm:h-[360px]"
              >
                <iframe
                  :src="pdfPreviewUrl"
                  :title="item.fileName || item.title"
                  class="w-full h-full bg-white"
                ></iframe>
              </div>
              <ProjectMockupPreview v-else :image="item.image" :title="item.title" size="lg" />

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

              <p
                v-if="pdfError"
                class="p-3 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-amber-200 flex items-start gap-2"
              >
                <AlertCircle class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{{ pdfError }}</span>
              </p>

              <div class="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div class="text-xs font-mono text-slate-400">
                  Kontributor: <span class="text-white">Anggota {{ item.contributors?.join(' · ') }}</span>
                </div>

                <div class="flex flex-wrap items-center gap-2.5">
                  <button
                    v-if="item.fileUrl"
                    type="button"
                    class="px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 text-xs font-bold text-rose-100 flex items-center gap-2 transition"
                    @click="handleOpenPdf"
                  >
                    <FileText class="w-4 h-4 text-rose-300" />
                    <span>Buka File PDF</span>
                  </button>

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
                <span
                  v-if="item.fileUrl"
                  class="px-3 py-1 rounded-full text-[11px] font-mono bg-rose-500/15 border border-rose-400/35 text-rose-200 flex items-center gap-1"
                >
                  <FileText class="w-3 h-3" /> PDF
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

              <!-- Embedded PDF Preview (When Certificate Has PDF Only) -->
              <div
                v-else-if="pdfPreviewUrl"
                class="relative rounded-2xl bg-[#040816] border border-slate-700/80 overflow-hidden h-[340px] sm:h-[400px]"
              >
                <iframe
                  :src="pdfPreviewUrl"
                  :title="item.fileName || item.title"
                  class="w-full h-full bg-white"
                ></iframe>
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

              <div v-if="item.image || pdfPreviewUrl" class="space-y-1">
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

              <p
                v-if="pdfError"
                class="p-3 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-amber-200 flex items-start gap-2"
              >
                <AlertCircle class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{{ pdfError }}</span>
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

                <button
                  v-if="item.fileUrl"
                  type="button"
                  class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-xs font-bold text-white flex items-center gap-2 hover:brightness-110 transition shrink-0"
                  @click="handleOpenPdf"
                >
                  <FileText class="w-4 h-4" />
                  <span>Buka File PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { X, Github, ExternalLink, Award, BadgeCheck, FileText, AlertCircle } from 'lucide-vue-next'
import ProjectMockupPreview from '@/components/portfolio/ProjectMockupPreview.vue'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'
import { resolveOpenablePdfUrl, openPdfInNewTab } from '@/utils/fileStorage'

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

const pdfPreviewUrl = ref('')
const pdfError = ref('')
let revokePreview = () => {}

function cleanupPdfPreview() {
  revokePreview()
  revokePreview = () => {}
  pdfPreviewUrl.value = ''
}

watch(
  () => [props.item, props.type],
  async ([item]) => {
    cleanupPdfPreview()
    pdfError.value = ''

    if (!item?.fileUrl || item?.image) return

    try {
      const resolved = await resolveOpenablePdfUrl(item.fileUrl)
      if (resolved.missing) {
        pdfError.value =
          'File PDF berukuran besar ini disimpan di browser saat diunggah dan belum tersedia di perangkat ini.'
        return
      }
      pdfPreviewUrl.value = resolved.url
      revokePreview = resolved.revoke
    } catch (err) {
      pdfError.value = err?.message || 'Gagal memuat preview file PDF.'
    }
  },
  { immediate: true }
)

async function handleOpenPdf() {
  if (!props.item?.fileUrl) return
  pdfError.value = ''
  const result = await openPdfInNewTab(props.item.fileUrl, props.item.fileName || `${props.item.title}.pdf`)
  if (!result.ok) {
    pdfError.value = result.error
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.item) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  cleanupPdfPreview()
  window.removeEventListener('keydown', handleKeydown)
})
</script>
