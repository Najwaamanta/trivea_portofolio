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
        v-if="open"
        class="fixed inset-0 z-[130] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-hidden overscroll-none"
        role="dialog"
        aria-modal="true"
        aria-label="Konfigurasi Integrasi MockAPI.io"
        @click.self="$emit('close')"
      >
        <div
          class="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-[#070b1d] border border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.92)] overflow-hidden"
          @click.stop
        >
          <div class="h-1 w-full shrink-0 bg-gradient-to-r from-sky-400 via-indigo-500 to-pink-500"></div>

          <button
            type="button"
            aria-label="Tutup konfigurasi MockAPI"
            class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition"
            @click="$emit('close')"
          >
            <X class="w-4 h-4" />
          </button>

          <div class="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6">
            <!-- Header -->
            <div class="space-y-1.5 pr-10">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-sky-400/30 text-[10px] font-mono uppercase tracking-[0.2em] text-sky-300">
                <Database class="w-3 h-3" />
                <span>MOCKAPI.IO INTEGRATION</span>
              </div>
              <h3 class="font-display font-black text-xl sm:text-2xl text-white">
                Konfigurasi &amp; Sinkronisasi MockAPI
              </h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Hubungkan website TRIVÉA ke endpoint <a href="https://mockapi.io/" target="_blank" rel="noopener noreferrer" class="text-sky-300 hover:underline">mockapi.io</a> untuk mengambil data Project, Sertifikat, Tech Stack, dan menyimpan pesan Contact secara real-time.
              </p>
            </div>

            <!-- Quick Mode Selector -->
            <div class="space-y-2">
              <label class="block text-[11px] font-mono uppercase tracking-wider text-slate-300">
                Mode Resource MockAPI
              </label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  :class="[
                    'p-3 rounded-xl border text-left transition',
                    form.mode === 'unified'
                      ? 'bg-blue-600/20 border-sky-400/60 text-white'
                      : 'bg-[#0b1126] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  ]"
                  @click="form.mode = 'unified'"
                >
                  <div class="text-xs font-bold flex items-center justify-between">
                    <span>Free Plan (2 Resource)</span>
                    <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Disarankan</span>
                  </div>
                  <p class="text-[11px] text-slate-400 mt-1">
                    Resource <code class="text-sky-300">/portfolio</code> &amp; <code class="text-pink-300">/contacts</code> pada 1 project.
                  </p>
                </button>

                <button
                  type="button"
                  :class="[
                    'p-3 rounded-xl border text-left transition',
                    form.mode === 'split'
                      ? 'bg-blue-600/20 border-sky-400/60 text-white'
                      : 'bg-[#0b1126] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  ]"
                  @click="form.mode = 'split'"
                >
                  <div class="text-xs font-bold">4 Resource Terpisah</div>
                  <p class="text-[11px] text-slate-400 mt-1">
                    <code class="text-sky-300">/projects</code>, <code class="text-sky-300">/certificates</code>, <code class="text-sky-300">/techstacks</code>, <code class="text-pink-300">/contacts</code>.
                  </p>
                </button>
              </div>
            </div>

            <!-- Base URL Input -->
            <div class="space-y-3">
              <div>
                <label for="mockapi-base-url" class="block text-xs font-medium text-slate-300 mb-1.5">
                  MockAPI Base URL
                </label>
                <input
                  id="mockapi-base-url"
                  v-model="form.baseUrl"
                  type="url"
                  placeholder="https://67xxxxxxxxxxxxxx.mockapi.io/api/v1"
                  class="w-full h-[44px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none focus:ring-1 focus:ring-sky-400/40 text-xs sm:text-sm font-mono text-white placeholder:text-slate-500"
                />
                <p class="text-[11px] text-slate-500 mt-1">
                  Salin dari dashboard MockAPI.io (tanpa nama resource di akhir). Bisa juga diisi permanen lewat file <code class="text-slate-300">.env</code> pada variabel <code class="text-sky-300">VITE_MOCKAPI_BASE_URL</code>.
                </p>
              </div>

              <!-- Resource names for unified mode -->
              <div v-if="form.mode === 'unified'" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label for="mockapi-portfolio-res" class="block text-[11px] font-mono text-slate-400 mb-1">
                    Nama Resource Portfolio
                  </label>
                  <input
                    id="mockapi-portfolio-res"
                    v-model="form.portfolioResource"
                    type="text"
                    placeholder="portfolio"
                    class="w-full h-[40px] px-3 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs font-mono text-white"
                  />
                </div>
                <div>
                  <label for="mockapi-contacts-res" class="block text-[11px] font-mono text-slate-400 mb-1">
                    Nama Resource Contact
                  </label>
                  <input
                    id="mockapi-contacts-res"
                    v-model="form.contactsResource"
                    type="text"
                    placeholder="contacts"
                    class="w-full h-[40px] px-3 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs font-mono text-white"
                  />
                </div>
              </div>

              <!-- Optional individual URLs for split mode -->
              <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-mono text-slate-400 mb-1">URL Projects (opsional)</label>
                  <input
                    v-model="form.projectsUrl"
                    type="url"
                    placeholder="Default: {BaseURL}/projects"
                    class="w-full h-[38px] px-3 rounded-xl bg-[#0b1126] border border-slate-800 text-[11px] font-mono text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label class="block text-[11px] font-mono text-slate-400 mb-1">URL Certificates (opsional)</label>
                  <input
                    v-model="form.certificatesUrl"
                    type="url"
                    placeholder="Default: {BaseURL}/certificates"
                    class="w-full h-[38px] px-3 rounded-xl bg-[#0b1126] border border-slate-800 text-[11px] font-mono text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label class="block text-[11px] font-mono text-slate-400 mb-1">URL Tech Stacks (opsional)</label>
                  <input
                    v-model="form.techStacksUrl"
                    type="url"
                    placeholder="Default: {BaseURL}/techstacks"
                    class="w-full h-[38px] px-3 rounded-xl bg-[#0b1126] border border-slate-800 text-[11px] font-mono text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label class="block text-[11px] font-mono text-slate-400 mb-1">URL Contacts (opsional)</label>
                  <input
                    v-model="form.contactsUrl"
                    type="url"
                    placeholder="Default: {BaseURL}/contacts"
                    class="w-full h-[38px] px-3 rounded-xl bg-[#0b1126] border border-slate-800 text-[11px] font-mono text-white placeholder:text-slate-500"
                  />
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                :disabled="isTesting"
                class="flex-1 min-w-[170px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:brightness-110 disabled:opacity-60 text-xs font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition"
                @click="handleSaveAndTest"
              >
                <Loader2 v-if="isTesting" class="w-4 h-4 animate-spin" />
                <Wifi v-else class="w-4 h-4" />
                <span>{{ isTesting ? 'Menguji Koneksi...' : 'Simpan & Uji Koneksi' }}</span>
              </button>

              <button
                type="button"
                :disabled="isSeeding || !form.baseUrl.trim()"
                class="py-2.5 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 disabled:opacity-50 border border-emerald-400/40 text-xs font-bold text-emerald-200 flex items-center justify-center gap-2 transition"
                @click="handleSeed"
              >
                <Loader2 v-if="isSeeding" class="w-4 h-4 animate-spin" />
                <UploadCloud v-else class="w-4 h-4" />
                <span>{{ isSeeding ? 'Mengunggah Seed...' : 'Isi Data Awal (Auto-Seed)' }}</span>
              </button>

              <button
                type="button"
                class="py-2.5 px-3.5 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition"
                @click="handleReset"
              >
                Reset
              </button>
            </div>

            <!-- Diagnostic / Seed Result Feedback -->
            <div
              v-if="statusBanner"
              :class="[
                'p-4 rounded-2xl border text-xs space-y-2',
                statusBanner.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                  : statusBanner.type === 'error'
                    ? 'bg-rose-500/10 border-rose-500/35 text-rose-200'
                    : 'bg-sky-500/10 border-sky-500/30 text-sky-200'
              ]"
            >
              <div class="flex items-start gap-2 font-semibold">
                <CheckCircle2 v-if="statusBanner.type === 'success'" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <AlertCircle v-else class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{{ statusBanner.title }}</span>
              </div>
              <div v-if="statusBanner.details?.length" class="space-y-1 pl-6 text-[11px] font-mono opacity-90">
                <div v-for="(line, idx) in statusBanner.details" :key="idx">
                  {{ line }}
                </div>
              </div>
            </div>

            <!-- Compact 3-Step Guide -->
            <div class="p-4 rounded-2xl bg-[#0b1126]/90 border border-slate-800/90 space-y-2.5">
              <div class="text-[11px] font-mono uppercase tracking-wider text-sky-300 font-semibold">
                Panduan Cepat Setup di MockAPI.io (2 Menit)
              </div>
              <ol class="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                <li>
                  Buka <a href="https://mockapi.io/" target="_blank" rel="noopener noreferrer" class="text-sky-300 hover:underline">mockapi.io</a>, login, lalu buat <strong>New Project</strong> (misal: <code class="text-sky-200">trivea-portfolio</code>).
                </li>
                <li>
                  Buat 2 resource: <code class="text-sky-300">portfolio</code> (field: <code class="text-slate-200">type</code> String, <code class="text-slate-200">itemKey</code> String, <code class="text-slate-200">title</code> String, <code class="text-slate-200">category</code> String, <code class="text-slate-200">data</code> Object) dan <code class="text-pink-300">contacts</code> (field: <code class="text-slate-200">name</code>, <code class="text-slate-200">recipients</code> Array, <code class="text-slate-200">recipientEmails</code> Array, <code class="text-slate-200">subject</code>, <code class="text-slate-200">message</code>, <code class="text-slate-200">channel</code>).
                </li>
                <li>
                  Salin Base URL project ke kolom di atas, klik <strong>Simpan &amp; Uji Koneksi</strong>, lalu klik <strong>Isi Data Awal (Auto-Seed)</strong> untuk mengunggah otomatis 4 Project, 10 Sertifikat, dan 3 Tech Stack.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { reactive, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import {
  X,
  Database,
  Wifi,
  UploadCloud,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-vue-next'
import {
  getMockApiConfig,
  saveMockApiConfig,
  resetMockApiConfig,
  testMockApiConnection
} from '@/services/mockApi'
import { usePortfolioStore } from '@/stores/portfolio'
import { useContactStore } from '@/stores/contact'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'updated'])

const portfolioStore = usePortfolioStore()
const contactStore = useContactStore()
const { isSeeding } = storeToRefs(portfolioStore)

useBodyScrollLock(() => props.open)

const form = reactive({
  baseUrl: '',
  mode: 'unified',
  portfolioResource: 'portfolio',
  contactsResource: 'contacts',
  projectsUrl: '',
  certificatesUrl: '',
  techStacksUrl: '',
  contactsUrl: ''
})

const isTesting = ref(false)
const statusBanner = ref(null)

function loadCurrentConfig() {
  const cfg = getMockApiConfig()
  form.baseUrl = cfg.baseUrl
  form.mode = cfg.mode
  form.portfolioResource = cfg.portfolioResource || 'portfolio'
  form.contactsResource = cfg.contactsResource || 'contacts'
  form.projectsUrl = cfg.projectsUrl
  form.certificatesUrl = cfg.certificatesUrl
  form.techStacksUrl = cfg.techStacksUrl
  form.contactsUrl = cfg.contactsUrl
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      loadCurrentConfig()
      statusBanner.value = null
    }
  }
)

function handleKeydown(e) {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => {
  loadCurrentConfig()
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

async function handleSaveAndTest() {
  isTesting.value = true
  statusBanner.value = null

  try {
    const saved = saveMockApiConfig({ ...form })
    const result = await testMockApiConnection(saved)

    await Promise.all([
      portfolioStore.fetchPortfolioData({ force: true }),
      contactStore.fetchMessages()
    ])

    emit('updated', saved)

    if (result.ok) {
      statusBanner.value = {
        type: 'success',
        title: 'Koneksi ke MockAPI.io berhasil!',
        details: [
          `Portfolio: ${result.portfolio.message}`,
          `Contacts: ${result.contacts.message}`
        ]
      }
    } else {
      statusBanner.value = {
        type: 'error',
        title: 'Sebagian atau seluruh endpoint belum bisa diakses.',
        details: [
          `Portfolio: ${result.portfolio.message}`,
          `Contacts: ${result.contacts.message}`
        ]
      }
    }
  } catch (err) {
    statusBanner.value = {
      type: 'error',
      title: err?.message || 'Gagal menguji koneksi MockAPI.'
    }
  } finally {
    isTesting.value = false
  }
}

async function handleSeed() {
  statusBanner.value = null
  saveMockApiConfig({ ...form })

  const res = await portfolioStore.seedToMockApi()
  if (res.ok) {
    emit('updated', getMockApiConfig())
    statusBanner.value = {
      type: 'success',
      title: 'Sinkronisasi data awal ke MockAPI berhasil!',
      details: [
        `Berhasil dibuat: ${res.summary.created} item baru`,
        `Sudah ada (dilewati): ${res.summary.skipped} item`,
        `Total data portofolio: ${res.summary.total} item (4 Project, 10 Sertifikat, 3 Tech Stack)`
      ]
    }
  } else {
    statusBanner.value = {
      type: 'error',
      title: res.error || 'Gagal mengunggah data awal ke MockAPI.'
    }
  }
}

async function handleReset() {
  resetMockApiConfig()
  loadCurrentConfig()
  await Promise.all([
    portfolioStore.fetchPortfolioData({ force: true }),
    contactStore.fetchMessages()
  ])
  statusBanner.value = {
    type: 'info',
    title: 'Konfigurasi dikembalikan ke pengaturan default (.env / lokal).'
  }
  emit('updated', getMockApiConfig())
}
</script>
