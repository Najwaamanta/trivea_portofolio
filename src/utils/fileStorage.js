const IDB_NAME = 'trivea_portfolio_files_v1'
const IDB_STORE = 'pdf_files'
const IDB_PREFIX = 'idb://'

// MockAPI free tier enforces ~100 KB total JSON body limit (413 above ~100 KB).
// Keep inline base64 PDFs strictly below this threshold so metadata + image still fit.
export const MAX_INLINE_PDF_CHARS = 60000
export const MAX_TOTAL_MOCKAPI_BYTES = 95000
export const MAX_LOCAL_PDF_BYTES = 10 * 1024 * 1024 // 10 MB

export function isPdfDataUrl(value) {
  return typeof value === 'string' && value.trim().startsWith('data:application/pdf')
}

export function isIndexedDbFileUrl(value) {
  return typeof value === 'string' && value.trim().startsWith(IDB_PREFIX)
}

export function isSupportedPdfFile(file) {
  if (!file) return false
  if (file.type === 'application/pdf') return true
  return /\.pdf$/i.test(file.name || '')
}

export function getPdfStorageKind(fileUrl) {
  if (!fileUrl) return 'none'
  if (isPdfDataUrl(fileUrl)) return 'cloud-inline'
  if (isIndexedDbFileUrl(fileUrl)) return 'browser-local'
  return 'external-url'
}

export function formatBytes(bytes) {
  const num = Number(bytes || 0)
  if (num < 1024) return `${num} B`
  if (num < 1024 * 1024) return `${Math.max(1, Math.round(num / 1024))} KB`
  return `${(num / (1024 * 1024)).toFixed(1)} MB`
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Gagal membaca file PDF dari perangkat.'))
    reader.readAsDataURL(file)
  })
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Browser tidak mendukung penyimpanan lokal IndexedDB.'))
      return
    }
    const request = indexedDB.open(IDB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: 'id' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('Gagal membuka database file lokal.'))
  })
}

export async function saveLocalPdf({ id, blob, fileName, sizeBytes }) {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite')
    tx.objectStore(IDB_STORE).put({
      id,
      blob,
      fileName: fileName || 'dokumen.pdf',
      sizeBytes: sizeBytes || blob?.size || 0,
      savedAt: new Date().toISOString()
    })
    tx.oncomplete = () => resolve(`${IDB_PREFIX}${id}`)
    tx.onerror = () => reject(tx.error || new Error('Gagal menyimpan file PDF di browser.'))
  })
}

export async function getLocalPdf(fileUrl) {
  if (!isIndexedDbFileUrl(fileUrl)) return null
  const id = fileUrl.slice(IDB_PREFIX.length)
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly')
    const req = tx.objectStore(IDB_STORE).get(id)
    req.onsuccess = () => resolve(req.result || null)
    req.onerror = () => reject(req.error || new Error('Gagal memuat file PDF dari penyimpanan browser.'))
  })
}

export async function deleteLocalPdf(fileUrl) {
  if (!isIndexedDbFileUrl(fileUrl)) return
  const id = fileUrl.slice(IDB_PREFIX.length)
  try {
    const db = await openDatabase()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite')
      tx.objectStore(IDB_STORE).delete(id)
      tx.oncomplete = () => resolve(true)
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // ignore cleanup failures
  }
}

export async function storePdfFile(file, { preferCloud = true, availableChars = MAX_INLINE_PDF_CHARS } = {}) {
  if (!isSupportedPdfFile(file)) {
    throw new Error('Format tidak didukung. Pilih file dokumen PDF (.pdf).')
  }
  if (file.size > MAX_LOCAL_PDF_BYTES) {
    throw new Error('Ukuran file PDF terlalu besar. Maksimal 10 MB.')
  }

  const sizeLabel = formatBytes(file.size)

  if (preferCloud && availableChars > 10000) {
    const dataUrl = await readFileAsDataUrl(file)
    if (dataUrl.startsWith('data:application/pdf') && dataUrl.length <= availableChars) {
      return {
        fileUrl: dataUrl,
        fileName: file.name,
        storage: 'cloud-inline',
        sizeBytes: file.size,
        metaLabel: `${file.name} • ${sizeLabel} (MockAPI Cloud)`
      }
    }
  }

  const localId = `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  const blob = file instanceof Blob ? file : new Blob([file], { type: 'application/pdf' })
  const refUrl = await saveLocalPdf({
    id: localId,
    blob,
    fileName: file.name,
    sizeBytes: file.size
  })

  return {
    fileUrl: refUrl,
    fileName: file.name,
    storage: 'browser-local',
    sizeBytes: file.size,
    metaLabel: `${file.name} • ${sizeLabel} (Browser Lokal)`
  }
}

function dataUrlToBlob(dataUrl) {
  const parts = dataUrl.split(',')
  const mimeMatch = parts[0]?.match(/data:([^;]+);base64/i)
  const mime = mimeMatch ? mimeMatch[1] : 'application/pdf'
  const binary = atob(parts[1] || '')
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new Blob([bytes], { type: mime })
}

export async function resolveOpenablePdfUrl(fileUrl) {
  if (!fileUrl) return { url: '', revoke: () => {}, missing: false }

  if (isPdfDataUrl(fileUrl)) {
    const blob = dataUrlToBlob(fileUrl)
    const objectUrl = URL.createObjectURL(blob)
    return {
      url: objectUrl,
      revoke: () => URL.revokeObjectURL(objectUrl),
      missing: false
    }
  }

  if (isIndexedDbFileUrl(fileUrl)) {
    const record = await getLocalPdf(fileUrl)
    if (!record?.blob) {
      return { url: '', revoke: () => {}, missing: true }
    }
    const objectUrl = URL.createObjectURL(record.blob)
    return {
      url: objectUrl,
      revoke: () => URL.revokeObjectURL(objectUrl),
      missing: false,
      fileName: record.fileName
    }
  }

  return { url: fileUrl, revoke: () => {}, missing: false }
}

export async function renderPdfCoverImage(
  file,
  { maxWidth = 900, maxHeight = 680, maxChars = 68000, background = '#ffffff' } = {}
) {
  const [{ getDocument, GlobalWorkerOptions }, workerModule] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url')
  ])

  GlobalWorkerOptions.workerSrc = workerModule.default

  const arrayBuffer = await file.arrayBuffer()
  const loadingTask = getDocument({ data: new Uint8Array(arrayBuffer) })
  const pdf = await loadingTask.promise

  try {
    const page = await pdf.getPage(1)
    const baseViewport = page.getViewport({ scale: 1 })
    const fitScale = Math.min(maxWidth / baseViewport.width, maxHeight / baseViewport.height, 2)
    const viewport = page.getViewport({ scale: Math.max(0.5, fitScale) })

    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Browser tidak mendukung rendering cover PDF.')

    canvas.width = Math.max(1, Math.round(viewport.width))
    canvas.height = Math.max(1, Math.round(viewport.height))
    ctx.fillStyle = background
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    await page.render({ canvas, canvasContext: ctx, viewport, background }).promise

    const qualities = [0.84, 0.74, 0.64, 0.54, 0.44, 0.34]
    let currentCanvas = canvas
    let bestUrl = ''

    for (let pass = 0; pass < 4; pass++) {
      for (const q of qualities) {
        const candidate = currentCanvas.toDataURL('image/jpeg', q)
        if (!candidate || candidate === 'data:,') continue
        bestUrl = candidate
        if (candidate.length <= maxChars) {
          return {
            dataUrl: candidate,
            pageCount: pdf.numPages,
            sizeKb: Math.max(1, Math.round((candidate.length * 0.75) / 1024))
          }
        }
      }

      const nextCanvas = document.createElement('canvas')
      nextCanvas.width = Math.max(240, Math.round(currentCanvas.width * 0.76))
      nextCanvas.height = Math.max(180, Math.round(currentCanvas.height * 0.76))
      const nextCtx = nextCanvas.getContext('2d')
      if (!nextCtx) break
      nextCtx.fillStyle = background
      nextCtx.fillRect(0, 0, nextCanvas.width, nextCanvas.height)
      nextCtx.drawImage(currentCanvas, 0, 0, nextCanvas.width, nextCanvas.height)
      currentCanvas = nextCanvas
    }

    return {
      dataUrl: bestUrl,
      pageCount: pdf.numPages,
      sizeKb: Math.max(1, Math.round((bestUrl.length * 0.75) / 1024))
    }
  } finally {
    try {
      await pdf.destroy()
    } catch {
      // ignore destroy errors
    }
  }
}

export async function openPdfInNewTab(fileUrl, fallbackName = 'dokumen.pdf') {
  if (!fileUrl) return { ok: false, error: 'File PDF tidak tersedia.' }

  if (!isPdfDataUrl(fileUrl) && !isIndexedDbFileUrl(fileUrl)) {
    window.open(fileUrl, '_blank', 'noopener,noreferrer')
    return { ok: true }
  }

  try {
    const resolved = await resolveOpenablePdfUrl(fileUrl)
    if (resolved.missing || !resolved.url) {
      return {
        ok: false,
        error: 'File PDF besar ini disimpan di perangkat/browser lain saat diunggah. Unggah ulang atau gunakan link PDF publik.'
      }
    }

    const opened = window.open(resolved.url, '_blank', 'noopener,noreferrer')
    if (!opened) {
      // Fallback to direct download when popup blocker intervenes
      const anchor = document.createElement('a')
      anchor.href = resolved.url
      anchor.download = fallbackName || resolved.fileName || 'dokumen.pdf'
      document.body.appendChild(anchor)
      anchor.click()
      document.body.removeChild(anchor)
    }

    // Revoke after browser has loaded the tab/download
    setTimeout(() => resolved.revoke(), 60000)
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err?.message || 'Gagal membuka file PDF.' }
  }
}
