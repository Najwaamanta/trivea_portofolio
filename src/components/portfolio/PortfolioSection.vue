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
      <div class="flex justify-center">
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
            Tech Stack
          </button>
        </div>
      </div>

      <!-- TAB 1: PROJECTS -->
      <div v-if="activeTab === 'projects'" class="space-y-6">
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
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
    </div>

    <!-- Detail Preview Modal -->
    <PortfolioDetailModal
      :item="detailItem"
      :type="detailType"
      @close="detailItem = null"
    />
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { Sparkles } from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/portfolio'
import ProjectCard from '@/components/portfolio/ProjectCard.vue'
import CertificateCard from '@/components/portfolio/CertificateCard.vue'
import PortfolioDetailModal from '@/components/portfolio/PortfolioDetailModal.vue'

const portfolioStore = usePortfolioStore()
const {
  projects,
  certificates,
  activeTab,
  selectedProjectCategory,
  selectedCertCategory,
  selectedCertMember,
  projectCategories,
  filteredProjects,
  filteredCertificates
} = storeToRefs(portfolioStore)

const { techStackGroups, certificateCategories, certificateMembers } = portfolioStore

// Detail Preview Modal State
const detailItem = ref(null)
const detailType = ref('project')

function openDetailModal(type, item) {
  detailType.value = type
  detailItem.value = item
}

function resetCertFilters() {
  selectedCertCategory.value = 'Semua'
  selectedCertMember.value = 'Semua'
}
</script>
