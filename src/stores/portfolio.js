import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  initialProjects,
  initialCertificates,
  initialTechStackGroups
} from '@/data/portfolioSeed'
import {
  isMockApiConfigured,
  fetchAllPortfolioFromApi,
  seedPortfolioToApi
} from '@/services/mockApi'

const DEFAULT_CERT_CATEGORIES = [
  'Pelatihan System Analyst',
  'Hasil Asesmen',
  'Sertifikat SAP',
  'Sertifikat Magang'
]

export const usePortfolioStore = defineStore('portfolio', () => {
  const projects = ref(structuredClone(initialProjects))
  const certificates = ref(structuredClone(initialCertificates))
  const techStackGroups = ref(structuredClone(initialTechStackGroups))

  const activeTab = ref('projects') // 'projects' | 'certificates' | 'techstack'
  const selectedProjectCategory = ref('Semua')
  const selectedCertCategory = ref('Semua')
  const selectedCertMember = ref('Semua')

  // MockAPI sync states (FR-14 & NFR-06)
  const isLoading = ref(false)
  const isSeeding = ref(false)
  const apiError = ref('')
  const dataSource = ref('local') // 'mockapi' | 'local' | 'empty-remote'
  const lastSyncedAt = ref(null)
  const hasFetched = ref(false)

  const projectCategories = computed(() => {
    const unique = new Set(projects.value.map((p) => p.category).filter(Boolean))
    return ['Semua', ...Array.from(unique)]
  })

  const filteredProjects = computed(() => {
    if (selectedProjectCategory.value === 'Semua') return projects.value
    return projects.value.filter((p) => p.category === selectedProjectCategory.value)
  })

  const certificateCategories = computed(() => {
    const existing = new Set(certificates.value.map((c) => c.category).filter(Boolean))
    const ordered = DEFAULT_CERT_CATEGORIES.filter((cat) => existing.has(cat))
    const extras = Array.from(existing).filter((cat) => !DEFAULT_CERT_CATEGORIES.includes(cat))
    return ['Semua', ...ordered, ...extras]
  })

  const certificateMembers = [
    { key: 'Semua', label: 'Semua Anggota' },
    { key: 'najwa', label: '01 Najwa' },
    { key: 'syepria', label: '02 Syepria' },
    { key: 'aulia', label: '03 Aulia' }
  ]

  const filteredCertificates = computed(() => {
    return certificates.value.filter((cert) => {
      const matchCat =
        selectedCertCategory.value === 'Semua' || cert.category === selectedCertCategory.value
      const matchMember =
        selectedCertMember.value === 'Semua' || cert.recipientSlug === selectedCertMember.value
      return matchCat && matchMember
    })
  })

  function restoreLocalFallback() {
    projects.value = structuredClone(initialProjects)
    certificates.value = structuredClone(initialCertificates)
    techStackGroups.value = structuredClone(initialTechStackGroups)
  }

  async function fetchPortfolioData({ force = false } = {}) {
    if (hasFetched.value && !force && dataSource.value === 'mockapi') {
      return { ok: true, source: 'mockapi' }
    }

    if (!isMockApiConfigured()) {
      restoreLocalFallback()
      dataSource.value = 'local'
      apiError.value = ''
      hasFetched.value = true
      return { ok: false, source: 'local', reason: 'unconfigured' }
    }

    isLoading.value = true
    apiError.value = ''

    try {
      const result = await fetchAllPortfolioFromApi()

      if (result.rawCount === 0) {
        restoreLocalFallback()
        dataSource.value = 'empty-remote'
        apiError.value =
          'Terhubung ke MockAPI, tetapi resource portfolio masih kosong. Klik "Setup MockAPI" lalu "Isi Data Awal (Seed)" untuk mengunggah data Project, Sertifikat, dan Tech Stack.'
        hasFetched.value = true
        return { ok: true, source: 'empty-remote' }
      }

      projects.value = result.projects
      certificates.value = result.certificates
      techStackGroups.value = result.techStackGroups
      dataSource.value = 'mockapi'
      lastSyncedAt.value = new Date().toISOString()
      hasFetched.value = true

      // Reset filter if current category no longer exists in fetched data
      if (
        selectedProjectCategory.value !== 'Semua' &&
        !projectCategories.value.includes(selectedProjectCategory.value)
      ) {
        selectedProjectCategory.value = 'Semua'
      }
      if (
        selectedCertCategory.value !== 'Semua' &&
        !certificateCategories.value.includes(selectedCertCategory.value)
      ) {
        selectedCertCategory.value = 'Semua'
      }

      return { ok: true, source: 'mockapi', counts: result }
    } catch (err) {
      restoreLocalFallback()
      dataSource.value = 'local'
      apiError.value =
        err?.message ||
        'Gagal mengambil data dari MockAPI. Menampilkan data cadangan lokal.'
      hasFetched.value = true
      return { ok: false, source: 'local', error: apiError.value }
    } finally {
      isLoading.value = false
    }
  }

  async function seedToMockApi() {
    isSeeding.value = true
    apiError.value = ''
    try {
      const summary = await seedPortfolioToApi({
        projects: initialProjects,
        certificates: initialCertificates,
        techStackGroups: initialTechStackGroups
      })
      await fetchPortfolioData({ force: true })
      return { ok: true, summary }
    } catch (err) {
      const message = err?.message || 'Gagal melakukan seed data ke MockAPI.'
      apiError.value = message
      return { ok: false, error: message }
    } finally {
      isSeeding.value = false
    }
  }

  return {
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
    certificateMembers,
    filteredCertificates,
    isLoading,
    isSeeding,
    apiError,
    dataSource,
    lastSyncedAt,
    hasFetched,
    fetchPortfolioData,
    seedToMockApi
  }
})
