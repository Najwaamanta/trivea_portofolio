import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  initialProjects,
  initialCertificates,
  initialTechStackGroups,
  normalizeProject,
  normalizeCertificate,
  normalizeTechStackGroup
} from '@/data/portfolioSeed'
import {
  isMockApiConfigured,
  fetchAllPortfolioFromApi,
  seedPortfolioToApi,
  createPortfolioItemInApi,
  updatePortfolioItemInApi,
  deletePortfolioItemInApi
} from '@/services/mockApi'
import { deleteLocalPdf } from '@/utils/fileStorage'

const LOCAL_PORTFOLIO_KEY = 'trivea_portfolio_cms_local_v1'

const DEFAULT_CERT_CATEGORIES = [
  'Pelatihan System Analyst',
  'Hasil Asesmen',
  'Sertifikat SAP',
  'Sertifikat Magang'
]

function loadLocalPortfolio() {
  try {
    const raw = localStorage.getItem(LOCAL_PORTFOLIO_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (
      Array.isArray(parsed?.projects) &&
      Array.isArray(parsed?.certificates) &&
      Array.isArray(parsed?.techStackGroups)
    ) {
      return {
        projects: parsed.projects.map(normalizeProject),
        certificates: parsed.certificates.map(normalizeCertificate),
        techStackGroups: parsed.techStackGroups.map(normalizeTechStackGroup)
      }
    }
  } catch {
    // ignore storage errors
  }
  return null
}

function saveLocalPortfolio(projects, certificates, techStackGroups) {
  try {
    localStorage.setItem(
      LOCAL_PORTFOLIO_KEY,
      JSON.stringify({
        projects,
        certificates,
        techStackGroups
      })
    )
  } catch {
    // ignore quota / private mode errors
  }
}

export const usePortfolioStore = defineStore('portfolio', () => {
  const savedLocal = loadLocalPortfolio()

  const projects = ref(savedLocal ? savedLocal.projects : structuredClone(initialProjects))
  const certificates = ref(
    savedLocal ? savedLocal.certificates : structuredClone(initialCertificates)
  )
  const techStackGroups = ref(
    savedLocal ? savedLocal.techStackGroups : structuredClone(initialTechStackGroups)
  )

  const activeTab = ref('projects') // 'projects' | 'certificates' | 'techstack'
  const selectedProjectCategory = ref('Semua')
  const selectedCertCategory = ref('Semua')
  const selectedCertMember = ref('Semua')

  // MockAPI sync & CMS states (FR-14 & NFR-06)
  const isLoading = ref(false)
  const isSeeding = ref(false)
  const isSaving = ref(false)
  const isDeleting = ref(false)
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

  function getListRef(type) {
    if (type === 'project') return projects
    if (type === 'certificate') return certificates
    return techStackGroups
  }

  function normalizeByType(type, payload) {
    if (type === 'project') return normalizeProject(payload)
    if (type === 'certificate') return normalizeCertificate(payload)
    return normalizeTechStackGroup(payload)
  }

  function generateItemKey(type) {
    const prefix = type === 'project' ? 'proj' : type === 'certificate' ? 'cert' : 'tech'
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  }

  function restoreLocalFallback() {
    const local = loadLocalPortfolio()
    projects.value = local ? local.projects : structuredClone(initialProjects)
    certificates.value = local ? local.certificates : structuredClone(initialCertificates)
    techStackGroups.value = local ? local.techStackGroups : structuredClone(initialTechStackGroups)
  }

  function persistLocalSnapshot() {
    saveLocalPortfolio(projects.value, certificates.value, techStackGroups.value)
  }

  function ensureValidFilters() {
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
      ensureValidFilters()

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

  async function createPortfolioItem(type, payload) {
    isSaving.value = true
    apiError.value = ''

    const itemKey = payload.itemKey || generateItemKey(type)
    const prepared = { ...payload, itemKey }

    try {
      if (isMockApiConfigured()) {
        if (dataSource.value === 'local') {
          throw new Error(
            'Koneksi MockAPI sedang tidak aktif. Klik tombol Sync untuk menghubungkan ulang sebelum menyimpan ke server.'
          )
        }

        const created = await createPortfolioItemInApi(type, prepared)

        if (dataSource.value === 'empty-remote') {
          await fetchPortfolioData({ force: true })
        } else {
          const listRef = getListRef(type)
          listRef.value = [created, ...listRef.value]
          lastSyncedAt.value = new Date().toISOString()
        }

        ensureValidFilters()
        return { ok: true, source: 'mockapi', item: created }
      }

      const localItem = normalizeByType(type, { ...prepared, id: itemKey })
      const listRef = getListRef(type)
      listRef.value = [localItem, ...listRef.value]
      persistLocalSnapshot()
      ensureValidFilters()
      return { ok: true, source: 'local', item: localItem }
    } catch (err) {
      const message = err?.message || 'Gagal menambahkan data baru.'
      return { ok: false, error: message }
    } finally {
      isSaving.value = false
    }
  }

  async function updatePortfolioItem(type, targetItem, payload) {
    isSaving.value = true
    apiError.value = ''

    const listRef = getListRef(type)
    const targetId = targetItem?.id
    const targetApiId = targetItem?.apiId || targetItem?.id
    const prepared = {
      ...targetItem,
      ...payload,
      itemKey: payload.itemKey || targetItem?.itemKey || generateItemKey(type)
    }

    try {
      if (isMockApiConfigured()) {
        if (dataSource.value !== 'mockapi' || !targetItem?.apiId) {
          throw new Error(
            'Item ini belum tersinkron dengan MockAPI. Klik "Sync" atau jalankan "Isi Data Awal (Auto-Seed)" di Setup MockAPI terlebih dahulu.'
          )
        }

        const updated = await updatePortfolioItemInApi(type, targetApiId, prepared)
        listRef.value = listRef.value.map((item) =>
          item.id === targetId || item.apiId === targetApiId ? updated : item
        )
        lastSyncedAt.value = new Date().toISOString()
        ensureValidFilters()
        return { ok: true, source: 'mockapi', item: updated }
      }

      const updatedLocal = normalizeByType(type, { ...prepared, id: targetId })
      listRef.value = listRef.value.map((item) => (item.id === targetId ? updatedLocal : item))
      persistLocalSnapshot()
      ensureValidFilters()
      return { ok: true, source: 'local', item: updatedLocal }
    } catch (err) {
      const message = err?.message || 'Gagal memperbarui data.'
      return { ok: false, error: message }
    } finally {
      isSaving.value = false
    }
  }

  async function deletePortfolioItem(type, targetItem) {
    isDeleting.value = true
    apiError.value = ''

    const listRef = getListRef(type)
    const targetId = targetItem?.id
    const targetApiId = targetItem?.apiId || targetItem?.id

    try {
      if (isMockApiConfigured()) {
        if (dataSource.value !== 'mockapi' || !targetItem?.apiId) {
          throw new Error(
            'Item ini belum tersinkron dengan MockAPI. Klik "Sync" atau jalankan "Isi Data Awal (Auto-Seed)" di Setup MockAPI terlebih dahulu.'
          )
        }

        await deletePortfolioItemInApi(type, targetApiId)
        if (targetItem?.fileUrl) {
          await deleteLocalPdf(targetItem.fileUrl)
        }
        listRef.value = listRef.value.filter(
          (item) => item.id !== targetId && item.apiId !== targetApiId
        )
        lastSyncedAt.value = new Date().toISOString()
        ensureValidFilters()
        return { ok: true, source: 'mockapi' }
      }

      if (targetItem?.fileUrl) {
        await deleteLocalPdf(targetItem.fileUrl)
      }
      listRef.value = listRef.value.filter((item) => item.id !== targetId)
      persistLocalSnapshot()
      ensureValidFilters()
      return { ok: true, source: 'local' }
    } catch (err) {
      const message = err?.message || 'Gagal menghapus data.'
      return { ok: false, error: message }
    } finally {
      isDeleting.value = false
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
    isSaving,
    isDeleting,
    apiError,
    dataSource,
    lastSyncedAt,
    hasFetched,
    fetchPortfolioData,
    seedToMockApi,
    createPortfolioItem,
    updatePortfolioItem,
    deletePortfolioItem
  }
})
