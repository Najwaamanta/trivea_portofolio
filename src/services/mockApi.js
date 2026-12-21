import {
  normalizeProject,
  normalizeCertificate,
  normalizeTechStackGroup,
  toSerializableProject,
  toSerializableCertificate,
  toSerializableTechStack,
  toUnifiedPortfolioRecord
} from '@/data/portfolioSeed'

const CONFIG_STORAGE_KEY = 'trivea_mockapi_config_v1'
const DEFAULT_TIMEOUT_MS = 10000

function trimSlash(url = '') {
  return String(url || '').trim().replace(/\/+$/, '')
}

function getEnvConfig() {
  const mode = (import.meta.env.VITE_MOCKAPI_MODE || 'unified').trim().toLowerCase()
  return {
    baseUrl: trimSlash(import.meta.env.VITE_MOCKAPI_BASE_URL || ''),
    mode: mode === 'split' ? 'split' : 'unified',
    portfolioResource: (import.meta.env.VITE_MOCKAPI_PORTFOLIO_RESOURCE || 'portfolio').trim(),
    contactsResource: (import.meta.env.VITE_MOCKAPI_CONTACTS_RESOURCE || 'contacts').trim(),
    projectsUrl: trimSlash(import.meta.env.VITE_MOCKAPI_PROJECTS_URL || ''),
    certificatesUrl: trimSlash(import.meta.env.VITE_MOCKAPI_CERTIFICATES_URL || ''),
    techStacksUrl: trimSlash(import.meta.env.VITE_MOCKAPI_TECHSTACKS_URL || ''),
    contactsUrl: trimSlash(import.meta.env.VITE_MOCKAPI_CONTACTS_URL || '')
  }
}

function getStoredOverride() {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export function getMockApiConfig() {
  const env = getEnvConfig()
  const override = getStoredOverride()

  if (!override) {
    return {
      ...env,
      source: env.baseUrl || env.contactsUrl || env.projectsUrl ? 'env' : 'unconfigured'
    }
  }

  const merged = {
    ...env,
    baseUrl: trimSlash(override.baseUrl ?? env.baseUrl),
    mode: override.mode === 'split' ? 'split' : override.mode === 'unified' ? 'unified' : env.mode,
    portfolioResource: (override.portfolioResource || env.portfolioResource || 'portfolio').trim(),
    contactsResource: (override.contactsResource || env.contactsResource || 'contacts').trim(),
    projectsUrl: trimSlash(override.projectsUrl ?? env.projectsUrl),
    certificatesUrl: trimSlash(override.certificatesUrl ?? env.certificatesUrl),
    techStacksUrl: trimSlash(override.techStacksUrl ?? env.techStacksUrl),
    contactsUrl: trimSlash(override.contactsUrl ?? env.contactsUrl)
  }

  return {
    ...merged,
    source: merged.baseUrl || merged.contactsUrl || merged.projectsUrl ? 'custom' : 'unconfigured'
  }
}

export function saveMockApiConfig(nextConfig) {
  const sanitized = {
    baseUrl: trimSlash(nextConfig.baseUrl || ''),
    mode: nextConfig.mode === 'split' ? 'split' : 'unified',
    portfolioResource: (nextConfig.portfolioResource || 'portfolio').trim(),
    contactsResource: (nextConfig.contactsResource || 'contacts').trim(),
    projectsUrl: trimSlash(nextConfig.projectsUrl || ''),
    certificatesUrl: trimSlash(nextConfig.certificatesUrl || ''),
    techStacksUrl: trimSlash(nextConfig.techStacksUrl || ''),
    contactsUrl: trimSlash(nextConfig.contactsUrl || '')
  }
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(sanitized))
  } catch {
    // ignore storage errors in private mode
  }
  return getMockApiConfig()
}

export function resetMockApiConfig() {
  try {
    localStorage.removeItem(CONFIG_STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
  return getMockApiConfig()
}

export function resolveEndpoints(config = getMockApiConfig()) {
  const base = trimSlash(config.baseUrl)
  const portfolioUrl = base ? `${base}/${config.portfolioResource || 'portfolio'}` : ''
  const contactsUrl = config.contactsUrl || (base ? `${base}/${config.contactsResource || 'contacts'}` : '')

  if (config.mode === 'split') {
    return {
      mode: 'split',
      portfolioUrl,
      projectsUrl: config.projectsUrl || (base ? `${base}/projects` : ''),
      certificatesUrl: config.certificatesUrl || (base ? `${base}/certificates` : ''),
      techStacksUrl: config.techStacksUrl || (base ? `${base}/techstacks` : ''),
      contactsUrl
    }
  }

  return {
    mode: 'unified',
    portfolioUrl,
    projectsUrl: portfolioUrl,
    certificatesUrl: portfolioUrl,
    techStacksUrl: portfolioUrl,
    contactsUrl
  }
}

export function isMockApiConfigured(config = getMockApiConfig()) {
  const endpoints = resolveEndpoints(config)
  if (endpoints.mode === 'split') {
    return Boolean(
      endpoints.projectsUrl ||
        endpoints.certificatesUrl ||
        endpoints.techStacksUrl ||
        endpoints.contactsUrl
    )
  }
  return Boolean(endpoints.portfolioUrl || endpoints.contactsUrl)
}

export async function requestJson(url, options = {}) {
  if (!url) {
    throw new Error('URL MockAPI belum dikonfigurasi.')
  }

  const controller = new AbortController()
  const timeoutMs = options.timeoutMs || DEFAULT_TIMEOUT_MS
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {})
      }
    })

    if (!response.ok) {
      let detail = ''
      try {
        const text = await response.text()
        detail = text ? ` — ${text.slice(0, 140)}` : ''
      } catch {
        // ignore body read error
      }

      if (response.status === 404) {
        throw new Error(
          `Resource tidak ditemukan (404) di ${url}. Pastikan nama resource di MockAPI.io sudah sesuai.`
        )
      }
      if (response.status === 429) {
        throw new Error('Batas request MockAPI tercapai sementara (429). Coba lagi beberapa saat.')
      }
      throw new Error(`Permintaan ke MockAPI gagal (HTTP ${response.status})${detail}`)
    }

    if (response.status === 204) return null
    return await response.json()
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Koneksi ke MockAPI timeout. Periksa koneksi internet atau URL MockAPI.')
    }
    throw err
  } finally {
    clearTimeout(timer)
  }
}

function classifyUnifiedType(record) {
  const explicit = String(record?.type || record?.data?.type || '')
    .trim()
    .toLowerCase()
  if (explicit === 'project' || explicit === 'projects') return 'project'
  if (explicit === 'certificate' || explicit === 'certificates' || explicit === 'sertifikat') {
    return 'certificate'
  }
  if (explicit === 'techstack' || explicit === 'tech_stack' || explicit === 'techstacks') {
    return 'techstack'
  }

  // Fallback heuristics if user added record manually in MockAPI without `type`
  if (Array.isArray(record?.items) || Array.isArray(record?.data?.items)) return 'techstack'
  if (record?.recipientName || record?.issuer || record?.data?.recipientName) return 'certificate'
  return 'project'
}

export async function fetchAllPortfolioFromApi() {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)

  if (!isMockApiConfigured(config)) {
    throw new Error('Endpoint MockAPI belum diatur. Isi VITE_MOCKAPI_BASE_URL di .env atau lewat panel Konfigurasi MockAPI.')
  }

  if (endpoints.mode === 'split') {
    const [rawProjects, rawCerts, rawTechStacks] = await Promise.all([
      endpoints.projectsUrl ? requestJson(endpoints.projectsUrl) : Promise.resolve([]),
      endpoints.certificatesUrl ? requestJson(endpoints.certificatesUrl) : Promise.resolve([]),
      endpoints.techStacksUrl ? requestJson(endpoints.techStacksUrl) : Promise.resolve([])
    ])

    const projects = Array.isArray(rawProjects) ? rawProjects.map(normalizeProject) : []
    const certificates = Array.isArray(rawCerts) ? rawCerts.map(normalizeCertificate) : []
    const techStackGroups = Array.isArray(rawTechStacks)
      ? rawTechStacks.map(normalizeTechStackGroup)
      : []

    return {
      mode: 'split',
      projects,
      certificates,
      techStackGroups,
      rawCount: projects.length + certificates.length + techStackGroups.length
    }
  }

  const records = await requestJson(endpoints.portfolioUrl)
  const list = Array.isArray(records) ? records : []

  const projects = []
  const certificates = []
  const techStackGroups = []

  for (const record of list) {
    const kind = classifyUnifiedType(record)
    if (kind === 'project') {
      projects.push(normalizeProject(record))
    } else if (kind === 'certificate') {
      certificates.push(normalizeCertificate(record))
    } else if (kind === 'techstack') {
      techStackGroups.push(normalizeTechStackGroup(record))
    }
  }

  return {
    mode: 'unified',
    projects,
    certificates,
    techStackGroups,
    rawCount: list.length
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function seedPortfolioToApi({
  projects = [],
  certificates = [],
  techStackGroups = []
}) {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)

  if (!isMockApiConfigured(config)) {
    throw new Error('Isi Base URL MockAPI terlebih dahulu sebelum melakukan seed data.')
  }

  let created = 0
  let skipped = 0

  if (endpoints.mode === 'split') {
    const [existingProjects, existingCerts, existingTech] = await Promise.all([
      requestJson(endpoints.projectsUrl).catch(() => []),
      requestJson(endpoints.certificatesUrl).catch(() => []),
      requestJson(endpoints.techStacksUrl).catch(() => [])
    ])

    const projKeys = new Set(
      (Array.isArray(existingProjects) ? existingProjects : []).map(
        (x) => x.itemKey || x.title
      )
    )
    const certKeys = new Set(
      (Array.isArray(existingCerts) ? existingCerts : []).map(
        (x) => x.itemKey || `${x.title}-${x.recipientName}`
      )
    )
    const techKeys = new Set(
      (Array.isArray(existingTech) ? existingTech : []).map((x) => x.itemKey || x.title)
    )

    for (const p of projects) {
      const payload = toSerializableProject(p)
      if (projKeys.has(payload.itemKey) || projKeys.has(payload.title)) {
        skipped++
        continue
      }
      await requestJson(endpoints.projectsUrl, {
        method: 'POST',
        body: JSON.stringify(payload)
      })
      created++
      await sleep(120)
    }

    for (const c of certificates) {
      const payload = toSerializableCertificate(c)
      if (certKeys.has(payload.itemKey) || certKeys.has(`${payload.title}-${payload.recipientName}`)) {
        skipped++
        continue
      }
      await requestJson(endpoints.certificatesUrl, {
        method: 'POST',
        body: JSON.stringify(payload)
      })
      created++
      await sleep(120)
    }

    for (const g of techStackGroups) {
      const payload = toSerializableTechStack(g)
      if (techKeys.has(payload.itemKey) || techKeys.has(payload.title)) {
        skipped++
        continue
      }
      await requestJson(endpoints.techStacksUrl, {
        method: 'POST',
        body: JSON.stringify(payload)
      })
      created++
      await sleep(120)
    }

    return { created, skipped, total: projects.length + certificates.length + techStackGroups.length }
  }

  // Unified mode: 1 resource `portfolio`
  const existing = await requestJson(endpoints.portfolioUrl)
  const existingKeys = new Set(
    (Array.isArray(existing) ? existing : []).map(
      (x) => x.itemKey || x.data?.itemKey || `${x.type}:${x.title}`
    )
  )

  const recordsToSeed = [
    ...projects.map((item) => toUnifiedPortfolioRecord('project', item)),
    ...certificates.map((item) => toUnifiedPortfolioRecord('certificate', item)),
    ...techStackGroups.map((item) => toUnifiedPortfolioRecord('techstack', item))
  ]

  for (const record of recordsToSeed) {
    if (existingKeys.has(record.itemKey) || existingKeys.has(`${record.type}:${record.title}`)) {
      skipped++
      continue
    }
    await requestJson(endpoints.portfolioUrl, {
      method: 'POST',
      body: JSON.stringify(record)
    })
    created++
    await sleep(120)
  }

  return { created, skipped, total: recordsToSeed.length }
}

function getPortfolioTarget(type, endpoints) {
  if (endpoints.mode === 'split') {
    if (type === 'project') {
      return {
        url: endpoints.projectsUrl,
        serialize: toSerializableProject,
        normalize: normalizeProject
      }
    }
    if (type === 'certificate') {
      return {
        url: endpoints.certificatesUrl,
        serialize: toSerializableCertificate,
        normalize: normalizeCertificate
      }
    }
    return {
      url: endpoints.techStacksUrl,
      serialize: toSerializableTechStack,
      normalize: normalizeTechStackGroup
    }
  }

  return {
    url: endpoints.portfolioUrl,
    serialize: (item) => toUnifiedPortfolioRecord(type, item),
    normalize:
      type === 'project'
        ? normalizeProject
        : type === 'certificate'
          ? normalizeCertificate
          : normalizeTechStackGroup
  }
}

export async function createPortfolioItemInApi(type, payload) {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)
  const target = getPortfolioTarget(type, endpoints)

  if (!target.url) {
    throw new Error(`Endpoint MockAPI untuk "${type}" belum dikonfigurasi.`)
  }

  const created = await requestJson(target.url, {
    method: 'POST',
    body: JSON.stringify(target.serialize(payload))
  })

  return target.normalize(created)
}

export async function updatePortfolioItemInApi(type, apiId, payload) {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)
  const target = getPortfolioTarget(type, endpoints)

  if (!target.url) {
    throw new Error(`Endpoint MockAPI untuk "${type}" belum dikonfigurasi.`)
  }
  if (!apiId) {
    throw new Error('ID item MockAPI tidak ditemukan. Coba klik Sync terlebih dahulu.')
  }

  const updated = await requestJson(`${target.url}/${encodeURIComponent(apiId)}`, {
    method: 'PUT',
    body: JSON.stringify(target.serialize(payload))
  })

  return target.normalize(updated)
}

export async function deletePortfolioItemInApi(type, apiId) {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)
  const target = getPortfolioTarget(type, endpoints)

  if (!target.url) {
    throw new Error(`Endpoint MockAPI untuk "${type}" belum dikonfigurasi.`)
  }
  if (!apiId) {
    throw new Error('ID item MockAPI tidak ditemukan. Coba klik Sync terlebih dahulu.')
  }

  await requestJson(`${target.url}/${encodeURIComponent(apiId)}`, {
    method: 'DELETE'
  })

  return true
}

export async function fetchContactMessagesFromApi() {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)

  if (!endpoints.contactsUrl) {
    throw new Error('Endpoint Contact MockAPI belum dikonfigurasi.')
  }

  const data = await requestJson(endpoints.contactsUrl)
  const list = Array.isArray(data) ? data : []

  return list
    .map((msg) => ({
      id: String(msg.id ?? Date.now()),
      name: msg.name || 'Pengunjung',
      recipients: Array.isArray(msg.recipients)
        ? msg.recipients
        : typeof msg.recipients === 'string' && msg.recipients
          ? msg.recipients.split(',').map((s) => s.trim())
          : [],
      recipientEmails: Array.isArray(msg.recipientEmails)
        ? msg.recipientEmails
        : typeof msg.recipientEmails === 'string' && msg.recipientEmails
          ? msg.recipientEmails.split(',').map((s) => s.trim())
          : [],
      subject: msg.subject || 'Pesan Baru',
      message: msg.message || '',
      channel: msg.channel || 'mockapi',
      createdAt: msg.createdAt || new Date().toISOString()
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function createContactMessageInApi(payload) {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)

  if (!endpoints.contactsUrl) {
    throw new Error('Endpoint Contact MockAPI belum dikonfigurasi.')
  }

  const body = {
    name: String(payload.name || '').trim(),
    recipients: Array.isArray(payload.recipients) ? payload.recipients : [],
    recipientEmails: Array.isArray(payload.recipientEmails) ? payload.recipientEmails : [],
    subject: String(payload.subject || '').trim(),
    message: String(payload.message || '').trim(),
    channel: payload.channel || 'mockapi',
    createdAt: new Date().toISOString()
  }

  const created = await requestJson(endpoints.contactsUrl, {
    method: 'POST',
    body: JSON.stringify(body)
  })

  return {
    ...body,
    id: String(created?.id ?? Date.now()),
    createdAt: created?.createdAt || body.createdAt
  }
}

export async function deleteContactMessageInApi(id) {
  const config = getMockApiConfig()
  const endpoints = resolveEndpoints(config)

  if (!endpoints.contactsUrl) {
    throw new Error('Endpoint Contact MockAPI belum dikonfigurasi.')
  }

  await requestJson(`${endpoints.contactsUrl}/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  })
  return true
}

export async function testMockApiConnection(overrideConfig = null) {
  const config = overrideConfig ? { ...getMockApiConfig(), ...overrideConfig } : getMockApiConfig()
  const endpoints = resolveEndpoints(config)

  const results = {
    ok: false,
    mode: endpoints.mode,
    portfolio: { ok: false, count: 0, url: '', message: '' },
    contacts: { ok: false, count: 0, url: endpoints.contactsUrl, message: '' }
  }

  // Test portfolio endpoint(s)
  try {
    if (endpoints.mode === 'split') {
      const [p, c, t] = await Promise.all([
        requestJson(endpoints.projectsUrl),
        requestJson(endpoints.certificatesUrl),
        requestJson(endpoints.techStacksUrl)
      ])
      const total =
        (Array.isArray(p) ? p.length : 0) +
        (Array.isArray(c) ? c.length : 0) +
        (Array.isArray(t) ? t.length : 0)
      results.portfolio = {
        ok: true,
        count: total,
        url: `${endpoints.projectsUrl} (+2)`,
        message: `Terhubung (${total} total data dari 3 resource)`
      }
    } else {
      const data = await requestJson(endpoints.portfolioUrl)
      const count = Array.isArray(data) ? data.length : 0
      results.portfolio = {
        ok: true,
        count,
        url: endpoints.portfolioUrl,
        message: `Terhubung (${count} record di /${config.portfolioResource || 'portfolio'})`
      }
    }
  } catch (err) {
    results.portfolio = {
      ok: false,
      count: 0,
      url: endpoints.portfolioUrl || endpoints.projectsUrl,
      message: err?.message || 'Gagal terhubung ke resource portfolio'
    }
  }

  // Test contacts endpoint
  try {
    const data = await requestJson(endpoints.contactsUrl)
    const count = Array.isArray(data) ? data.length : 0
    results.contacts = {
      ok: true,
      count,
      url: endpoints.contactsUrl,
      message: `Terhubung (${count} pesan di /${config.contactsResource || 'contacts'})`
    }
  } catch (err) {
    results.contacts = {
      ok: false,
      count: 0,
      url: endpoints.contactsUrl,
      message: err?.message || 'Gagal terhubung ke resource contacts'
    }
  }

  results.ok = results.portfolio.ok && results.contacts.ok
  return results
}
