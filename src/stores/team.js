import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import najwaPhoto from '@/assets/images/najwa.png'
import syepriaPhoto from '@/assets/images/syepria.png'
import auliaPhoto from '@/assets/images/aulia.png'

export const useTeamStore = defineStore('team', () => {
  const defaultHeadline =
    import.meta.env.VITE_APP_TAGLINE || 'THREE • VISION • EXCELLENCE • AMBITION'

  const teamMembers = ref([
    {
      id: 0,
      slug: 'najwa',
      slot: 'Left Wing',
      badge: '01',
      name: 'Najwa Azzahra Amanta',
      nim: '102042330133',
      role: 'Frontend & System Analyst',
      specialization: 'Vue.js 3 Composition API, WebGL Interactive & UI Systems',
      bio: 'Mahasiswa Sistem Informasi Telkom University yang berfokus pada Frontend Development dan System Analysis. Memiliki kemampuan dalam analisis kebutuhan, perancangan sistem, UI/UX, serta pengembangan aplikasi web yang responsif dan berorientasi pada pengguna.',
      skills: ['Laravel', 'UI/UX Design', 'MySQL', 'Figma', 'UML'],
      socials: {
        github: 'https://github.com/NajwaAmanta',
        linkedin: 'https://www.linkedin.com/in/najwa-azzahra-amanta-914050292/',
        email: 'najwaamanta10@gmail.com'
      },
      photo: najwaPhoto,
      haloGradient: 'from-sky-400/40 via-blue-500/20 to-transparent',
      accentDot: 'bg-sky-400 shadow-[0_0_8px_#38bdf8]'
    },
    {
      id: 1,
      slug: 'syepria',
      slot: 'Center Lead',
      badge: '02',
      name: 'Syepria Bilqis Yosya',
      nim: '102042300139',
      role: 'Frontend & System Architect',
      specialization: 'React 18 Hooks, RESTful MockAPI & State Management',
      bio: 'Berfokus pada pengembangan frontend dan perancangan arsitektur sistem yang modular, efisien, dan terstruktur, dengan mengutamakan integrasi API, pengelolaan alur data, serta pengalaman pengguna yang responsif dan intuitif.',
      skills: ['Laravel', 'React.js', 'JavaScript', 'UI/UX Design', 'MySQL', 'Figma', 'UML', 'System Modeling'],
      socials: {
        github: 'https://github.com/aenasyrn',
        linkedin: 'https://www.linkedin.com/in/syepriabilqiisyosya',
        email: 'bilqissyepria@gmail.com'
      },
      photo: syepriaPhoto,
      haloGradient: 'from-purple-400/40 via-pink-500/25 to-transparent',
      accentDot: 'bg-pink-400 shadow-[0_0_8px_#f43f5e]'
    },
    {
      id: 2,
      slug: 'aulia',
      slot: 'Right Wing',
      badge: '03',
      name: 'Aulia Rahmatika',
      nim: '102042330078',
      role: 'UI/UX Designer & System Analyst',
      specialization: 'UI/UX Design, User Research & System Analysis',
      bio: 'Berfokus pada perancangan antarmuka dan pengalaman pengguna (UI/UX Design) serta analisis kebutuhan dan perancangan sistem. Berperan dalam memahami kebutuhan pengguna, menyusun alur interaksi, dan merancang tampilan website yang intuitif serta mudah digunakan. Selain itu, melakukan analisis proses dan kebutuhan sistem serta menyusun pemodelan sebagai acuan agar solusi yang dikembangkan sesuai dengan tujuan proyek.',
      skills: [
        'UI/UX Design',
        'User Research',
        'Figma',
        'System Analysis',
        'UML Modeling',
        'Laravel'
      ],
      socials: {
        github: 'https://github.com/Aulia2811',
        linkedin: 'https://www.linkedin.com/in/aulia-rahmatika28/',
        email: 'auliarahmatika145@gmail.com'
      },
      photo: auliaPhoto,
      haloGradient: 'from-rose-500/40 via-pink-500/20 to-transparent',
      accentDot: 'bg-violet-400 shadow-[0_0_8px_#a78bfa]'
    }
  ])

  const activeIndex = ref(1)
  const hoveredIndex = ref(null)

  const activeMember = computed(() => teamMembers.value[activeIndex.value])

  const activeSubHeadline = computed(() => {
    const idx = hoveredIndex.value !== null ? hoveredIndex.value : null
    if (idx !== null && teamMembers.value[idx]) {
      const member = teamMembers.value[idx]
      return `${member.name.toUpperCase()} (${member.nim}) — ${member.role.toUpperCase()}`
    }
    return defaultHeadline
  })

  function getMemberPosition(index) {
    const total = teamMembers.value.length
    const diff = (index - activeIndex.value + total) % total
    if (diff === 0) return 'center'
    if (diff === 1) return 'right'
    return 'left'
  }

  function selectMember(index) {
    const total = teamMembers.value.length
    activeIndex.value = ((index % total) + total) % total
  }

  function nextMember() {
    selectMember(activeIndex.value + 1)
  }

  function prevMember() {
    selectMember(activeIndex.value - 1)
  }

  function setHoveredMember(idx) {
    hoveredIndex.value = idx
  }

  function clearHoveredMember() {
    hoveredIndex.value = null
  }

  function getMemberBySlug(slug) {
    if (!slug) return null
    const normalized = String(slug).trim().toLowerCase()
    return teamMembers.value.find((m) => m.slug === normalized) || null
  }

  return {
    defaultHeadline,
    teamMembers,
    activeIndex,
    activeMember,
    activeSubHeadline,
    getMemberPosition,
    selectMember,
    nextMember,
    prevMember,
    setHoveredMember,
    clearHoveredMember,
    getMemberBySlug
  }
})
