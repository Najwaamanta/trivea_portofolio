<template>
  <header class="fixed top-4 left-0 right-0 z-50 px-4 sm:px-8 flex justify-center pointer-events-none">
    <div
      class="pointer-events-auto w-full max-w-6xl rounded-full dock-glass px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 shadow-[0_12px_45px_rgba(37,99,235,0.25),0_0_0_1px_rgba(56,189,248,0.22)] transition-all duration-300"
    >
      <!-- Brand Logo: TRIVÉA -->
      <RouterLink to="/" class="shrink-0 focus:outline-none" @click="scrollToTop">
        <BrandLogo :show-motto="false" />
      </RouterLink>

      <!-- Center Pill Navigation -->
      <nav
        class="flex items-center gap-1 bg-[#0b1229]/90 border border-slate-800/90 rounded-full p-1 shadow-inner overflow-x-auto"
      >
        <!-- Beranda Link -->
        <RouterLink
          to="/"
          :class="[
            'px-4 sm:px-5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer',
            activeSection === 'home'
              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-pink-600 text-white shadow-md shadow-blue-600/30'
              : 'text-slate-300 border border-transparent hover:text-white hover:bg-gradient-to-r hover:from-blue-600/25 hover:via-indigo-600/25 hover:to-pink-600/25 hover:border-sky-400/30'
          ]"
          @click="scrollToTop"
        >
          <Compass class="w-3.5 h-3.5 shrink-0" /> Beranda
        </RouterLink>

        <!-- Tentang Tim Anchor Navigation Link -->
        <a
          href="#about"
          :class="[
            'group px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all duration-300 cursor-pointer select-none',
            activeSection === 'about'
              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-pink-600 text-white shadow-md shadow-blue-600/30'
              : 'text-slate-300 border border-transparent hover:text-white hover:bg-gradient-to-r hover:from-blue-600/25 hover:via-indigo-600/25 hover:to-pink-600/25 hover:border-sky-400/30 hover:shadow-[0_0_18px_rgba(56,189,248,0.25)]'
          ]"
          @click="scrollToSection('about', $event)"
        >
          <Users
            :class="[
              'w-3.5 h-3.5 shrink-0 transition-all duration-300',
              activeSection === 'about'
                ? 'text-white'
                : 'text-slate-400 group-hover:text-sky-300 group-hover:scale-110'
            ]"
          />
          <span>Tentang Tim</span>
        </a>

        <!-- Portfolio Anchor Navigation Link -->
        <a
          href="#portfolio"
          :class="[
            'group px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all duration-300 cursor-pointer select-none',
            activeSection === 'portfolio'
              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-pink-600 text-white shadow-md shadow-blue-600/30'
              : 'text-slate-300 border border-transparent hover:text-white hover:bg-gradient-to-r hover:from-blue-600/25 hover:via-indigo-600/25 hover:to-pink-600/25 hover:border-sky-400/30 hover:shadow-[0_0_18px_rgba(56,189,248,0.25)]'
          ]"
          @click="scrollToSection('portfolio', $event)"
        >
          <Briefcase
            :class="[
              'w-3.5 h-3.5 shrink-0 transition-all duration-300',
              activeSection === 'portfolio'
                ? 'text-white'
                : 'text-slate-400 group-hover:text-sky-300 group-hover:scale-110'
            ]"
          />
          <span>Portfolio</span>
        </a>

        <!-- Kontak Anchor Navigation Link -->
        <a
          href="#contact"
          :class="[
            'group px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all duration-300 cursor-pointer select-none',
            activeSection === 'contact'
              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-pink-600 text-white shadow-md shadow-blue-600/30'
              : 'text-slate-300 border border-transparent hover:text-white hover:bg-gradient-to-r hover:from-blue-600/25 hover:via-indigo-600/25 hover:to-pink-600/25 hover:border-sky-400/30 hover:shadow-[0_0_18px_rgba(56,189,248,0.25)]'
          ]"
          @click="scrollToSection('contact', $event)"
        >
          <Mail
            :class="[
              'w-3.5 h-3.5 shrink-0 transition-all duration-300',
              activeSection === 'contact'
                ? 'text-white'
                : 'text-slate-400 group-hover:text-sky-300 group-hover:scale-110'
            ]"
          />
          <span>Kontak</span>
        </a>
      </nav>

      <!-- Right CTA Button: Scroll Directly to Contact Section -->
      <a
        href="#contact"
        class="hidden sm:inline-flex shrink-0 items-center justify-center gap-1 px-5 py-2 rounded-full text-xs font-bold text-white whitespace-nowrap bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 shadow-lg shadow-blue-600/25 hover:brightness-110 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(236,72,153,0.45)] active:scale-95 transition-all duration-300 cursor-pointer select-none"
        @click="scrollToSection('contact', $event)"
      >
        <span>Hubungi Kami</span>
        <ArrowUpRight class="w-3.5 h-3.5" />
      </a>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { Compass, Users, Briefcase, Mail, ArrowUpRight } from 'lucide-vue-next'
import BrandLogo from '@/components/ui/BrandLogo.vue'

const router = useRouter()
const route = useRoute()

const activeSection = ref('home')

function syncRouteSection() {
  if (route.path === '/about') {
    activeSection.value = 'about'
  } else if (route.path === '/portfolio') {
    activeSection.value = 'portfolio'
  } else if (route.path === '/contact') {
    activeSection.value = 'contact'
  } else if (route.hash === '#about') {
    activeSection.value = 'about'
  } else if (route.hash === '#portfolio') {
    activeSection.value = 'portfolio'
  } else if (route.hash === '#contact') {
    activeSection.value = 'contact'
  } else {
    activeSection.value = 'home'
  }
}

function scrollToSection(sectionId, e) {
  if (e) e.preventDefault()

  if (route.path !== '/') {
    router.push({ path: '/', hash: `#${sectionId}` })
    return
  }

  const el = document.getElementById(sectionId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.pushState(null, '', `#${sectionId}`)
    activeSection.value = sectionId
  } else {
    router.push({ path: '/', hash: `#${sectionId}` })
  }
}

function scrollToTop(e) {
  if (route.path === '/') {
    if (e) e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.history.pushState(null, '', '/')
    activeSection.value = 'home'
  }
}

let observer = null

function setupSectionObserver() {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (route.path !== '/' || !('IntersectionObserver' in window)) return

  const sectionIds = ['home', 'about', 'portfolio', 'contact']
  const elements = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean)

  if (!elements.length) return

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

      if (visible.length > 0) {
        activeSection.value = visible[0].target.id
      }
    },
    {
      threshold: [0.15, 0.35, 0.55],
      rootMargin: '-15% 0px -35% 0px'
    }
  )

  elements.forEach((el) => observer.observe(el))
}

watch(
  () => [route.path, route.hash],
  () => {
    syncRouteSection()
    setTimeout(setupSectionObserver, 120)
  }
)

onMounted(() => {
  syncRouteSection()
  if (
    route.path === '/' &&
    (route.hash === '#about' || route.hash === '#portfolio' || route.hash === '#contact')
  ) {
    const targetId = route.hash.slice(1)
    setTimeout(() => {
      const el = document.getElementById(targetId)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 250)
  }
  setupSectionObserver()
})

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>
