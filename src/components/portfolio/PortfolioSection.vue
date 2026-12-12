<template>
  <section
    id="portfolio"
    class="relative py-20 sm:py-28 px-4 sm:px-8 border-t border-slate-900/80 hero-studio-backdrop overflow-hidden"
  >
    <!-- Ambient Cosmic Glows -->
    <div class="pointer-events-none absolute -top-32 left-1/3 w-96 h-96 rounded-full bg-blue-600/12 blur-[130px] z-0"></div>
    <div class="pointer-events-none absolute -bottom-32 right-1/4 w-96 h-96 rounded-full bg-pink-600/12 blur-[130px] z-0"></div>

    <div class="relative z-10 max-w-6xl mx-auto space-y-10">
      <!-- Centered Section Header -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#090f24]/90 border border-slate-700/80 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.12)]"
        >
          <Sparkles class="w-3 h-3 text-sky-400" />
          <span>BUILT WITH PASSION, SHIPPED WITH PRIDE</span>
        </div>

        <h2 class="font-display font-black text-3xl sm:text-5xl lg:text-[52px] tracking-tight leading-tight text-white">
          Eksplorasi
          <span class="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Portfolio
          </span>
          <span class="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Tim
          </span>
        </h2>

        <p class="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Temukan inovasi aplikasi terbaru, pembuktian sertifikasi kompetensi resmi, dan fondasi teknologi mutakhir yang dikuasai oleh Tim TRIVÉA.
        </p>
      </div>

      <!-- Primary Pill Switcher: Projects / Certificates / Tech Stack -->
      <div class="flex flex-col items-center gap-4">
        <div
          class="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 shadow-xl"
        >
          <button
            type="button"
            :class="[
              'px-5 sm:px-7 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 whitespace-nowrap',
              activeTab === 'projects'
                ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-lg shadow-blue-600/25'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            ]"
            @click="activeTab = 'projects'"
          >
            Projects ({{ projects.length }})
          </button>

          <button
            type="button"
            :class="[
              'px-5 sm:px-7 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 whitespace-nowrap',
              activeTab === 'certificates'
                ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-lg shadow-blue-600/25'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            ]"
            @click="activeTab = 'certificates'"
          >
            Certificates ({{ certificates.length }})
          </button>

          <button
            type="button"
            :class="[
              'px-5 sm:px-7 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 whitespace-nowrap',
              activeTab === 'techstack'
                ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-lg shadow-blue-600/25'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            ]"
            @click="activeTab = 'techstack'"
          >
            Tech Stack ({{ techStackGroups.length }})
          </button>
        </div>

        <!-- Subtle MockAPI Sync Status Strip (FR-14) -->
        <div class="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono">
          <span
            :class="[
              'inline-flex items-center gap-2 px-3 py-1.5 rounded-full border',
              isLoading
                ? 'bg-sky-500/10 border-sky-400/35 text-sky-200'
                : dataSource === 'mockapi'
                  ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
                  : 'bg-amber-500/10 border-amber-400/30 text-amber-200'
            ]"
          >
            <Loader2 v-if="isLoading" class="w-3 h-3 animate-spin text-sky-400" />
            <span
              v-else
              :class="[
                'w-2 h-2 rounded-full',
                dataSource === 'mockapi'
                  ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                  : 'bg-amber-400'
              ]"
            ></span>
            <span v-if="isLoading">Memuat data dari MockAPI...</span>
            <span v-else-if="dataSource === 'mockapi'">MockAPI.io Terhubung</span>
            <span v-else-if="dataSource === 'empty-remote'">MockAPI Terhubung (Resource Kosong)</span>
            <span v-else>Data Lokal (Siap Dihubungkan ke MockAPI)</span>
          </span>

          <button
            type="button"
            :disabled="isLoading"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#070b1d]/90 hover:bg-slate-800/90 border border-slate-800 hover:border-sky-400/40 text-slate-300 hover:text-white disabled:opacity-50 transition"
            title="Muat ulang data dari MockAPI"
            @click="handleRefreshPortfolio"
          >
            <RefreshCw :class="['w-3 h-3 text-sky-400', isLoading ? 'animate-spin' : '']" />
            <span>Sync</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#070b1d]/90 hover:bg-slate-800/90 border border-slate-800 hover:border-pink-400/40 text-slate-300 hover:text-white transition"
            @click="isConfigModalOpen = true"
          >
            <Database class="w-3 h-3 text-pink-400" />
            <span>Setup MockAPI</span>
          </button>
        </div>
      </div>

      <!-- API Error / Fallback Banner (NFR-06) -->
      <div
        v-if="apiError"
        class="rounded-2xl bg-amber-500/10 border border-amber-400/35 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-100"
      >
        <div class="flex items-start gap-2.5">
          <AlertCircle class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div class="space-y-0.5">
            <p class="font-semibold text-amber-100">Informasi Koneksi MockAPI</p>
            <p class="text-amber-200/85 leading-relaxed">{{ apiError }}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            class="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-xs font-semibold text-white transition"
            @click="handleRefreshPortfolio"
          >
            Coba Lagi
          </button>
          <button
            type="button"
            class="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-sky-300 transition"
            @click="isConfigModalOpen = true"
          >
            Konfigurasi
          </button>
        </div>
      </div>

      <!-- Loading Skeleton Grid -->
      <div
        v-if="isLoading"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="idx in 3"
          :key="`skeleton-${idx}`"
          class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-5 space-y-4 animate-pulse"
        >
          <div class="h-44 rounded-xl bg-slate-800/70"></div>
          <div class="h-4 w-1/3 rounded-full bg-slate-800/80"></div>
          <div class="h-5 w-3/4 rounded-lg bg-slate-800/80"></div>
          <div class="space-y-2">
            <div class="h-3 w-full rounded bg-slate-800/60"></div>
            <div class="h-3 w-5/6 rounded bg-slate-800/60"></div>
          </div>
          <div class="h-9 w-full rounded-xl bg-slate-800/70"></div>
        </div>
      </div>

      <!-- TAB 1: PROJECTS -->
      <div v-else-if="activeTab === 'projects'" class="space-y-6">
        <!-- Category Filters -->
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="category in projectCategories"
            :key="category"
            type="button"
            :class="[
              'px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border',
              selectedProjectCategory === category
                ? 'bg-blue-600/20 border-sky-400/60 text-white shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                : 'bg-[#070b1d]/90 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            ]"
            @click="selectedProjectCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <!-- Projects Grid -->
        <div
          v-if="filteredProjects.length"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <ProjectCard
            v-for="project in filteredProjects"
            :key="project.id"
            :project="project"
            @preview="openDetailModal('project', $event)"
          />
        </div>

        <div
          v-else
          class="rounded-2xl bg-[#070b1d]/90 border border-slate-800 p-10 text-center space-y-3"
        >
          <p class="text-sm text-slate-400">Belum ada proyek pada kategori ini.</p>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-blue-600/20 border border-sky-400/50 text-xs font-semibold text-sky-300 hover:text-white transition"
            @click="selectedProjectCategory = 'Semua'"
          >
            Tampilkan Semua Proyek
          </button>
        </div>
      </div>

      <!-- TAB 2: CERTIFICATES -->
      <div v-else-if="activeTab === 'certificates'" class="space-y-6">
        <!-- Category Filters -->
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="cat in certificateCategories"
            :key="cat"
            type="button"
            :class="[
              'px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border',
              selectedCertCategory === cat
                ? 'bg-pink-600/20 border-pink-400/60 text-white shadow-[0_0_16px_rgba(236,72,153,0.2)]'
                : 'bg-[#070b1d]/90 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            ]"
            @click="selectedCertCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Member Filter Strip -->
        <div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#070b1d]/80 border border-slate-800/80">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-1">
              Filter Personel:
            </span>
            <button
              v-for="member in certificateMembers"
              :key="member.key"
              type="button"
              :class="[
                'px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition border',
                selectedCertMember === member.key
                  ? 'bg-sky-500/20 border-sky-400/60 text-sky-200'
                  : 'bg-[#0b132b] border-slate-800 text-slate-400 hover:text-white'
              ]"
              @click="selectedCertMember = member.key"
            >
              {{ member.label }}
            </button>
          </div>

          <span class="text-xs font-mono text-slate-400 px-1">
            Menampilkan <span class="text-sky-300 font-bold">{{ filteredCertificates.length }}</span> dari {{ certificates.length }} sertifikat
          </span>
        </div>

        <!-- Certificates Grid -->
        <div
          v-if="filteredCertificates.length"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <CertificateCard
            v-for="cert in filteredCertificates"
            :key="cert.id"
            :certificate="cert"
            @preview="openDetailModal('certificate', $event)"
          />
        </div>

        <div
          v-else
          class="rounded-2xl bg-[#070b1d]/90 border border-slate-800 p-10 text-center space-y-3"
        >
          <p class="text-sm text-slate-400">Tidak ada sertifikat yang cocok dengan filter ini.</p>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-blue-600/20 border border-sky-400/50 text-xs font-semibold text-sky-300 hover:text-white transition"
            @click="resetCertFilters"
          >
            Reset Filter Sertifikat
          </button>
        </div>
      </div>

      <!-- TAB 3: TECH STACK -->
      <div v-else>
        <div v-if="techStackGroups.length" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div
            v-for="group in techStackGroups"
            :key="group.id"
            class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 hover:border-sky-400/40 p-6 shadow-xl space-y-5 transition"
          >
            <div class="space-y-1.5">
              <div :class="['w-10 h-1 rounded-full bg-gradient-to-r', group.accent]"></div>
              <h3 class="font-display font-bold text-lg text-white">{{ group.title }}</h3>
              <p class="text-xs text-slate-400 leading-relaxed">{{ group.subtitle }}</p>
            </div>

            <div class="space-y-4">
              <div v-for="tech in group.items" :key="tech.name" class="space-y-1.5">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="font-semibold text-slate-200">{{ tech.name }}</span>
                  <span class="font-mono text-[10px] text-sky-300">Tim {{ tech.members }}</span>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                  <div
                    :class="['h-full rounded-full bg-gradient-to-r', group.accent]"
                    :style="{ width: `${tech.level}%` }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          v-else
          class="rounded-2xl bg-[#070b1d]/90 border border-slate-800 p-10 text-center space-y-3"
        >
          <p class="text-sm text-slate-400">Belum ada data Tech Stack pada MockAPI.</p>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-blue-600/20 border border-sky-400/50 text-xs font-semibold text-sky-300 hover:text-white transition"
            @click="isConfigModalOpen = true"
          >
            Buka Setup &amp; Seed MockAPI
          </button>
        </div>
      </div>
    </div>

    <!-- Detail Preview Modal -->
    <PortfolioDetailModal
      :item="detailItem"
      :type="detailType"
      @close="detailItem = null"
    />

    <!-- MockAPI Configuration & Auto-Seed Modal -->
    <MockApiConfigModal
      :open="isConfigModalOpen"
      @close="isConfigModalOpen = false"
    />
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { Sparkles, Database, RefreshCw, Loader2, AlertCircle } from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/portfolio'
import ProjectCard from '@/components/portfolio/ProjectCard.vue'
import CertificateCard from '@/components/portfolio/CertificateCard.vue'
import PortfolioDetailModal from '@/components/portfolio/PortfolioDetailModal.vue'
import MockApiConfigModal from '@/components/ui/MockApiConfigModal.vue'

const portfolioStore = usePortfolioStore()
const {
  projects,
  certificates,
  techStackGroups,
  activeTab,
  selectedProjectCategory,
  selectedCertCategory,
  selectedCertMember,
  projectCategories,
  filteredProjects,
  certificateCategories,
  filteredCertificates,
  isLoading,
  apiError,
  dataSource
} = storeToRefs(portfolioStore)

const { certificateMembers } = portfolioStore

// Detail Preview Modal State
const detailItem = ref(null)
const detailType = ref('project')
const isConfigModalOpen = ref(false)

onMounted(() => {
  portfolioStore.fetchPortfolioData()
})

function handleRefreshPortfolio() {
  portfolioStore.fetchPortfolioData({ force: true })
}

function openDetailModal(type, item) {
  detailType.value = type
  detailItem.value = item
}

function resetCertFilters() {
  selectedCertCategory.value = 'Semua'
  selectedCertMember.value = 'Semua'
}
</script>
