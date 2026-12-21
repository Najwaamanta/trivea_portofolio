<template>
  <article
    class="group relative rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 hover:border-sky-400/45 shadow-[0_14px_40px_rgba(0,0,0,0.55)] hover:shadow-[0_18px_45px_rgba(37,99,235,0.2)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
  >
    <!-- Top Section: Category Bar + Visual Mockup -->
    <div class="p-4 pb-3 space-y-3 bg-gradient-to-b from-[#0b122b]/80 to-transparent">
      <div class="flex items-center justify-between gap-2">
        <span
          class="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-[#0b132b] border border-slate-700/80 text-sky-200"
        >
          {{ project.category }}
        </span>
        <span
          v-if="project.fileUrl"
          class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-semibold bg-rose-500/15 border border-rose-400/35 text-rose-200 shrink-0"
          title="Dokumen PDF tersedia"
        >
          <FileText class="w-3 h-3" />
          <span>PDF</span>
        </span>
      </div>

      <!-- Project Screenshot Preview -->
      <ProjectMockupPreview :image="project.image" :title="project.title" />
    </div>

    <!-- Middle Content -->
    <div class="px-5 pb-5 pt-1 flex-1 flex flex-col justify-between gap-4">
      <div class="space-y-3">
        <!-- Emerald Highlight Badge -->
        <div
          class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10.5px] font-mono text-emerald-300"
        >
          <ArrowUpRight class="w-3 h-3 shrink-0" />
          <span class="truncate">{{ project.highlight }}</span>
        </div>

        <!-- Title & Subtitle -->
        <div>
          <h3 class="font-display font-bold text-lg text-white leading-snug group-hover:text-sky-300 transition">
            {{ project.title }}
          </h3>
          <p class="text-xs sm:text-[13px] font-semibold text-slate-200 mt-0.5 leading-snug">
            {{ project.subtitle }}
          </p>
        </div>

        <!-- Description -->
        <p class="text-xs text-slate-400 leading-relaxed line-clamp-3">
          {{ project.description }}
        </p>

        <!-- Tech Stack Pills -->
        <div class="flex flex-wrap gap-1.5 pt-1">
          <span
            v-for="tech in project.techStack"
            :key="tech"
            class="px-2.5 py-1 rounded-md bg-[#0b132b] border border-slate-800 text-[10px] font-mono text-slate-300"
          >
            {{ tech }}
          </span>
        </div>
      </div>

      <!-- Footer: Contributors & Action Buttons -->
      <div class="space-y-3 pt-3 border-t border-slate-800/80">
        <div>
          <div class="text-[9.5px] font-mono uppercase tracking-wider text-slate-500">
            KONTRIBUTOR TIM
          </div>
          <div class="text-xs font-mono text-slate-300 mt-0.5">
            Anggota {{ project.contributors.join(' · ') }}
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            class="flex-1 py-2.5 px-3.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 shadow-md shadow-blue-600/20 hover:brightness-110 active:scale-[0.98] flex items-center justify-center gap-1.5 transition"
            @click="$emit('preview', project)"
          >
            <span>Live Demo</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </button>

          <a
            :href="project.githubUrl || (isUiUxDesign ? 'https://www.figma.com' : 'https://github.com')"
            target="_blank"
            rel="noopener noreferrer"
            class="py-2.5 px-3.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-white bg-[#0b132b] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-1.5 transition shrink-0"
          >
            <ExternalLink v-if="isUiUxDesign" class="w-3.5 h-3.5 text-pink-400" />
            <Github v-else class="w-3.5 h-3.5 text-sky-400" />
            <span>{{ isUiUxDesign ? 'Prototype' : 'GitHub' }}</span>
          </a>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { ArrowUpRight, Github, ExternalLink, FileText } from 'lucide-vue-next'
import ProjectMockupPreview from '@/components/portfolio/ProjectMockupPreview.vue'

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

defineEmits(['preview'])

const isUiUxDesign = computed(() => props.project?.category === 'UI/UX Design')
</script>
