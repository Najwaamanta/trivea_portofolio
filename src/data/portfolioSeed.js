import antelopImg from '@/assets/images/portfolio/antelop.jpg'
import sipedangImg from '@/assets/images/portfolio/sipedang.jpg'
import cleanEnergyImg from '@/assets/images/portfolio/clean-energy.jpg'
import gwmImg from '@/assets/images/portfolio/gwm.jpg'
import najwaAsesmenImg from '@/assets/images/certificates/najwa-asesmen.png'
import najwaPelatihanImg from '@/assets/images/certificates/najwa-pelatihan.png'
import najwaMagangImg from '@/assets/images/certificates/najwa-magang.jpg'
import auliaAsesmenImg from '@/assets/images/certificates/aulia-asesmen.png'
import auliaPelatihanImg from '@/assets/images/certificates/aulia-pelatihan.png'
import auliaSapImg from '@/assets/images/certificates/aulia-sap.png'
import auliaMagangImg from '@/assets/images/certificates/aulia-magang.png'
import syepriaAsesmenImg from '@/assets/images/certificates/syepria-asesmen.png'
import syepriaPelatihanImg from '@/assets/images/certificates/syepria-pelatihan.png'
import syepriaMagangImg from '@/assets/images/certificates/syepria-magang.jpg'

export const PROJECT_IMAGE_MAP = {
  sipedang: sipedangImg,
  'proj-sipedang': sipedangImg,
  gwm: gwmImg,
  'proj-gwm': gwmImg,
  'clean-energy': cleanEnergyImg,
  'proj-clean-energy': cleanEnergyImg,
  antelop: antelopImg,
  'proj-antelop': antelopImg
}

export const CERTIFICATE_IMAGE_MAP = {
  'najwa-pelatihan': najwaPelatihanImg,
  'cert-pelatihan-sa-najwa': najwaPelatihanImg,
  'syepria-pelatihan': syepriaPelatihanImg,
  'cert-pelatihan-sa-syepria': syepriaPelatihanImg,
  'aulia-pelatihan': auliaPelatihanImg,
  'cert-pelatihan-sa-aulia': auliaPelatihanImg,
  'najwa-asesmen': najwaAsesmenImg,
  'cert-asesmen-sa-najwa': najwaAsesmenImg,
  'syepria-asesmen': syepriaAsesmenImg,
  'cert-asesmen-sa-syepria': syepriaAsesmenImg,
  'aulia-asesmen': auliaAsesmenImg,
  'cert-asesmen-sa-aulia': auliaAsesmenImg,
  'aulia-sap': auliaSapImg,
  'cert-sap-aulia': auliaSapImg,
  'najwa-magang': najwaMagangImg,
  'cert-magang-najwa': najwaMagangImg,
  'syepria-magang': syepriaMagangImg,
  'cert-magang-syepria': syepriaMagangImg,
  'aulia-magang': auliaMagangImg,
  'cert-magang-aulia': auliaMagangImg
}

export const PROJECT_IMAGE_PRESETS = [
  { key: '', label: 'Tanpa Preset (Kartu Default / URL)', preview: '' },
  { key: 'sipedang', label: 'Preset: SIPEDANG', preview: sipedangImg },
  { key: 'gwm', label: 'Preset: GWM (Water Monitor)', preview: gwmImg },
  { key: 'clean-energy', label: 'Preset: Clean Energy Hub', preview: cleanEnergyImg },
  { key: 'antelop', label: 'Preset: Antelop UI/UX', preview: antelopImg }
]

export const CERTIFICATE_IMAGE_PRESETS = [
  { key: '', label: 'Tanpa Preset (Kartu Default / URL)', preview: '' },
  { key: 'najwa-pelatihan', label: 'Preset: Pelatihan SA — Najwa', preview: najwaPelatihanImg },
  { key: 'syepria-pelatihan', label: 'Preset: Pelatihan SA — Syepria', preview: syepriaPelatihanImg },
  { key: 'aulia-pelatihan', label: 'Preset: Pelatihan SA — Aulia', preview: auliaPelatihanImg },
  { key: 'najwa-asesmen', label: 'Preset: Asesmen SA — Najwa', preview: najwaAsesmenImg },
  { key: 'syepria-asesmen', label: 'Preset: Asesmen SA — Syepria', preview: syepriaAsesmenImg },
  { key: 'aulia-asesmen', label: 'Preset: Asesmen SA — Aulia', preview: auliaAsesmenImg },
  { key: 'aulia-sap', label: 'Preset: SAP SCM500 — Aulia', preview: auliaSapImg },
  { key: 'najwa-magang', label: 'Preset: Magang — Najwa', preview: najwaMagangImg },
  { key: 'syepria-magang', label: 'Preset: Magang — Syepria', preview: syepriaMagangImg },
  { key: 'aulia-magang', label: 'Preset: Magang — Aulia', preview: auliaMagangImg }
]

export const TECH_ACCENT_PRESETS = [
  { value: 'from-sky-400 to-blue-500', label: 'Sky → Blue' },
  { value: 'from-indigo-400 to-purple-500', label: 'Indigo → Purple' },
  { value: 'from-pink-400 to-rose-500', label: 'Pink → Rose' },
  { value: 'from-emerald-400 to-teal-500', label: 'Emerald → Teal' },
  { value: 'from-amber-400 to-orange-500', label: 'Amber → Orange' }
]

export const initialProjects = [
  {
    id: 'proj-sipedang',
    itemKey: 'proj-sipedang',
    imageKey: 'sipedang',
    title: 'Website SIPEDANG',
    subtitle: 'Sistem Informasi Pendakian Gunung Gede Terintegrasi dan Microservice',
    category: 'Microservice',
    highlight: 'Arsitektur Microservice Terintegrasi',
    description:
      'Platform terintegrasi untuk manajemen reservasi kuota pendakian, verifikasi pendaki, dan monitoring pos Gunung Gede berbasis arsitektur microservice yang skalabel.',
    techStack: ['Laravel', 'Microservice', 'REST API', 'MySQL', 'Tailwind CSS'],
    contributors: ['01', '02', '03'],
    demoUrl: '',
    githubUrl: 'https://github.com/NajwaAmanta',
    mockupType: 'sipedang',
    image: sipedangImg
  },
  {
    id: 'proj-gwm',
    itemKey: 'proj-gwm',
    imageKey: 'gwm',
    title: 'Website GWM',
    subtitle: 'Gunung Kidul Water Monitor',
    category: 'Web App',
    highlight: 'Real-Time Monitoring Sumber Air',
    description:
      'Dashboard pemantauan ketersediaan, debit, dan distribusi air bersih di wilayah Gunung Kidul secara real-time untuk mendukung pengambilan keputusan berbasis data.',
    techStack: ['Vue.js 3', 'Laravel', 'MySQL', 'Chart Analytics', 'Tailwind CSS'],
    contributors: ['01', '03'],
    demoUrl: '',
    githubUrl: 'https://github.com/aenasyrn',
    mockupType: 'gwm',
    image: gwmImg
  },
  {
    id: 'proj-clean-energy',
    itemKey: 'proj-clean-energy',
    imageKey: 'clean-energy',
    title: 'Website Clean Energy Hub',
    subtitle: 'Portal Analitik & Edukasi Energi Bersih',
    category: 'Web App',
    highlight: 'Analitik Efisiensi Energi Terbarukan',
    description:
      'Platform web interaktif yang menyajikan data produksi energi terbarukan, kalkulator efisiensi daya, dan katalog inovasi energi bersih yang mudah diakses.',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'REST API'],
    contributors: ['02'],
    demoUrl: '',
    githubUrl: 'https://github.com/aenasyrn',
    mockupType: 'clean-energy',
    image: cleanEnergyImg
  },
  {
    id: 'proj-antelop',
    itemKey: 'proj-antelop',
    imageKey: 'antelop',
    title: 'User Interface Antelop',
    subtitle: 'Perancangan Antarmuka & Pengalaman Pengguna',
    category: 'UI/UX Design',
    highlight: 'Interactive Prototype & Design System',
    description:
      'Eksplorasi perancangan antarmuka (UI/UX) modern untuk aplikasi Antelop mulai dari user research, wireframe, design system, hingga prototipe interaktif siap kembang.',
    techStack: ['Figma', 'UI/UX Design', 'User Research', 'Design System', 'Prototyping'],
    contributors: ['03'],
    demoUrl: '',
    githubUrl: 'https://github.com/Aulia2811',
    mockupType: 'antelop',
    image: antelopImg
  }
]

export const initialCertificates = [
  {
    id: 'cert-pelatihan-sa-najwa',
    itemKey: 'cert-pelatihan-sa-najwa',
    imageKey: 'najwa-pelatihan',
    title: 'Sertifikat Pelatihan System Analyst',
    category: 'Pelatihan System Analyst',
    issuer: 'PT. Bisa Kompeten Indonesia (bisakompeten.id)',
    recipientName: 'Najwa Azzahra Amanta',
    recipientSlug: 'najwa',
    recipientBadge: '01',
    recipientNim: '102042330133',
    year: '2026',
    credentialCode: '058/BKI-TRN/X/2026',
    highlight: 'Pelatihan System Analyst • 16 JP',
    description:
      'Sertifikat partisipasi pelatihan System Analyst yang diselenggarakan pada 24–25 Oktober 2026 dengan durasi 16 JP oleh PT. Bisa Kompeten Indonesia melalui platform bisakompeten.id.',
    tags: ['System Analysis', '16 JP', 'Bisa Kompeten', 'UML'],
    image: najwaPelatihanImg,
    fileUrl: '/certificates/najwa-pelatihan-system-analyst.pdf'
  },
  {
    id: 'cert-pelatihan-sa-syepria',
    itemKey: 'cert-pelatihan-sa-syepria',
    imageKey: 'syepria-pelatihan',
    title: 'Sertifikat Pelatihan System Analyst',
    category: 'Pelatihan System Analyst',
    issuer: 'PT. Bisa Kompeten Indonesia (bisakompeten.id)',
    recipientName: 'Syepria Bilqis Yosya',
    recipientSlug: 'syepria',
    recipientBadge: '02',
    recipientNim: '102042300139',
    year: '2026',
    credentialCode: '069/BKI-TRN/X/2026',
    highlight: 'Pelatihan System Analyst • 16 JP',
    description:
      'Sertifikat partisipasi pelatihan System Analyst yang diselenggarakan pada 24–25 Oktober 2026 dengan durasi 16 JP oleh PT. Bisa Kompeten Indonesia melalui platform bisakompeten.id.',
    tags: ['System Analysis', '16 JP', 'Bisa Kompeten', 'UML'],
    image: syepriaPelatihanImg,
    fileUrl: '/certificates/syepria-pelatihan-system-analyst.pdf'
  },
  {
    id: 'cert-pelatihan-sa-aulia',
    itemKey: 'cert-pelatihan-sa-aulia',
    imageKey: 'aulia-pelatihan',
    title: 'Sertifikat Pelatihan System Analyst',
    category: 'Pelatihan System Analyst',
    issuer: 'PT. Bisa Kompeten Indonesia (bisakompeten.id)',
    recipientName: 'Aulia Rahmatika',
    recipientSlug: 'aulia',
    recipientBadge: '03',
    recipientNim: '102042330078',
    year: '2026',
    credentialCode: '065/BKI-TRN/X/2026',
    highlight: 'Pelatihan System Analyst • 16 JP',
    description:
      'Sertifikat partisipasi pelatihan System Analyst yang diselenggarakan pada 24–25 Oktober 2026 dengan durasi 16 JP oleh PT. Bisa Kompeten Indonesia melalui platform bisakompeten.id.',
    tags: ['System Analysis', '16 JP', 'Bisa Kompeten', 'UML'],
    image: auliaPelatihanImg,
    fileUrl: '/certificates/aulia-pelatihan-system-analyst.pdf'
  },
  {
    id: 'cert-asesmen-sa-najwa',
    itemKey: 'cert-asesmen-sa-najwa',
    imageKey: 'najwa-asesmen',
    title: 'Surat Keterangan Hasil Asesmen System Analyst',
    category: 'Hasil Asesmen',
    issuer: 'Lembaga Sertifikasi Profesi (LSP) INFORMATIKA • BNSP',
    recipientName: 'Najwa Azzahra Amanta',
    recipientSlug: 'najwa',
    recipientBadge: '01',
    recipientNim: '102042330133',
    year: '2026',
    credentialCode: '12963/SKHA/LSP-INF/10/2026',
    highlight: 'KOMPETEN • Skema Analis Sistem (BNSP)',
    description:
      'Surat Keterangan Hasil Asesmen resmi dari LSP INFORMATIKA (Lisensi BNSP-LSP-317-ID) pada skema Analis Sistem (System Analyst), diselenggarakan 26 Oktober 2026 dengan hasil keputusan KOMPETEN.',
    tags: ['BNSP', 'LSP Informatika', 'System Analyst', 'Kompeten'],
    image: najwaAsesmenImg,
    fileUrl: '/certificates/najwa-asesmen-system-analyst.pdf'
  },
  {
    id: 'cert-asesmen-sa-syepria',
    itemKey: 'cert-asesmen-sa-syepria',
    imageKey: 'syepria-asesmen',
    title: 'Surat Keterangan Hasil Asesmen System Analyst',
    category: 'Hasil Asesmen',
    issuer: 'Lembaga Sertifikasi Profesi (LSP) INFORMATIKA • BNSP',
    recipientName: 'Syepria Bilqis Yosya',
    recipientSlug: 'syepria',
    recipientBadge: '02',
    recipientNim: '102042300139',
    year: '2026',
    credentialCode: '12811/SKHA/LSP-INF/10/2026',
    highlight: 'KOMPETEN • Skema Analis Sistem (BNSP)',
    description:
      'Surat Keterangan Hasil Asesmen resmi dari LSP INFORMATIKA (Lisensi BNSP-LSP-317-ID) pada skema Analis Sistem (System Analyst), diselenggarakan 26 Oktober 2026 dengan hasil keputusan KOMPETEN.',
    tags: ['BNSP', 'LSP Informatika', 'System Analyst', 'Kompeten'],
    image: syepriaAsesmenImg,
    fileUrl: '/certificates/syepria-asesmen-system-analyst.pdf'
  },
  {
    id: 'cert-asesmen-sa-aulia',
    itemKey: 'cert-asesmen-sa-aulia',
    imageKey: 'aulia-asesmen',
    title: 'Surat Keterangan Hasil Asesmen System Analyst',
    category: 'Hasil Asesmen',
    issuer: 'Lembaga Sertifikasi Profesi (LSP) INFORMATIKA • BNSP',
    recipientName: 'Aulia Rahmatika',
    recipientSlug: 'aulia',
    recipientBadge: '03',
    recipientNim: '102042330078',
    year: '2026',
    credentialCode: '12840/SKHA/LSP-INF/10/2026',
    highlight: 'KOMPETEN • Skema Analis Sistem (BNSP)',
    description:
      'Surat Keterangan Hasil Asesmen resmi dari LSP INFORMATIKA (Lisensi BNSP-LSP-317-ID) pada skema Analis Sistem (System Analyst), diselenggarakan 26 Oktober 2026 dengan hasil keputusan KOMPETEN.',
    tags: ['BNSP', 'LSP Informatika', 'System Analyst', 'Kompeten'],
    image: auliaAsesmenImg,
    fileUrl: '/certificates/aulia-asesmen-system-analyst.pdf'
  },
  {
    id: 'cert-sap-aulia',
    itemKey: 'cert-sap-aulia',
    imageKey: 'aulia-sap',
    title: 'Sertifikat SAP Aulia Rahmatika',
    category: 'Sertifikat SAP',
    issuer: 'SAP University Partnership Program • EDUGATE',
    recipientName: 'Aulia Rahmatika',
    recipientSlug: 'aulia',
    recipientBadge: '03',
    recipientNim: '102042330078',
    year: '2024',
    credentialCode: 'ID 550173103',
    highlight: 'SCM500 • Business Processes in Procurement',
    description:
      'Certificate of Accomplishment SAP Course SCM500 - Business Processes in Procurement melalui SAP University Partnership Program (Telkom University & PT. Harfan Tri Megah / EDUGATE), 20 Desember 2024.',
    tags: ['SAP', 'SCM500', 'Procurement', 'ERP System'],
    image: auliaSapImg,
    fileUrl: '/certificates/aulia-sap-scm500.pdf'
  },
  {
    id: 'cert-magang-najwa',
    itemKey: 'cert-magang-najwa',
    imageKey: 'najwa-magang',
    title: 'Sertifikat Magang',
    category: 'Sertifikat Magang',
    issuer: 'PT Pegadaian Kanwil VIII Jakarta 1 (Danantara Indonesia)',
    recipientName: 'Najwa Azzahra Amanta',
    recipientSlug: 'najwa',
    recipientBadge: '01',
    recipientNim: '102042330133',
    year: '2026',
    credentialCode: 'PEGADAIAN-KW8-2026',
    highlight: 'Kelulusan Magang • Dept. Logistik & Umum',
    description:
      'Sertifikat kelulusan praktek kerja di Departemen Logistik & Umum PT Pegadaian Kanwil VIII Jakarta 1, terhitung mulai tanggal 22 Juni 2026 sampai dengan 18 September 2026.',
    tags: ['PT Pegadaian', 'Logistik & Umum', 'Magang Industri'],
    image: najwaMagangImg,
    fileUrl: '/certificates/najwa-magang-pegadaian.pdf'
  },
  {
    id: 'cert-magang-syepria',
    itemKey: 'cert-magang-syepria',
    imageKey: 'syepria-magang',
    title: 'Sertifikat Magang',
    category: 'Sertifikat Magang',
    issuer: 'PT Pegadaian Kanwil VIII Jakarta 1 (Danantara Indonesia)',
    recipientName: 'Syepria Bilqis Yosya',
    recipientSlug: 'syepria',
    recipientBadge: '02',
    recipientNim: '102042300139',
    year: '2026',
    credentialCode: 'PEGADAIAN-KW8-2026',
    highlight: 'Kelulusan Magang • Dept. Logistik & Umum',
    description:
      'Sertifikat kelulusan praktek kerja di Departemen Logistik & Umum PT Pegadaian Kanwil VIII Jakarta 1, terhitung mulai tanggal 22 Juni 2026 sampai dengan 18 September 2026.',
    tags: ['PT Pegadaian', 'Logistik & Umum', 'Magang Industri'],
    image: syepriaMagangImg,
    fileUrl: '/certificates/syepria-magang-pegadaian.pdf'
  },
  {
    id: 'cert-magang-aulia',
    itemKey: 'cert-magang-aulia',
    imageKey: 'aulia-magang',
    title: 'Sertifikat Magang',
    category: 'Sertifikat Magang',
    issuer: 'PT Telkom Infrastruktur Indonesia (InfraNexia)',
    recipientName: 'Aulia Rahmatika',
    recipientSlug: 'aulia',
    recipientBadge: '03',
    recipientNim: '102042330078',
    year: '2026',
    credentialCode: 'Tel.159/PS 000/JIFC-1D00000/2026',
    highlight: 'Magang Kerja • InfraNexia by Telkom Indonesia',
    description:
      'Sertifikat penyelesaian program magang kerja di PT Telkom Infrastruktur Indonesia (InfraNexia by Telkom Indonesia), terhitung mulai tanggal 02 Juli 2026 sampai 31 Agustus 2026.',
    tags: ['InfraNexia', 'Telkom Indonesia', 'Magang Industri'],
    image: auliaMagangImg,
    fileUrl: '/certificates/aulia-magang-infranexia.pdf'
  }
]

export const initialTechStackGroups = [
  {
    id: 'frontend',
    itemKey: 'tech-frontend',
    title: 'Frontend & Interactive UI',
    subtitle: 'Framework modern, animasi halus, dan antarmuka responsif',
    accent: 'from-sky-400 to-blue-500',
    items: [
      { name: 'Vue.js 3 (Composition API)', level: 92, members: '01 · 02 · 03' },
      { name: 'React.js & Hooks', level: 88, members: '02 · 01' },
      { name: 'Tailwind CSS', level: 95, members: '01 · 02 · 03' },
      { name: 'JavaScript (ES6+)', level: 90, members: '01 · 02 · 03' },
      { name: 'Three.js WebGL 3D', level: 84, members: '01 · 02' }
    ]
  },
  {
    id: 'backend',
    itemKey: 'tech-backend',
    title: 'Backend, API & Microservice',
    subtitle: 'Arsitektur layanan terintegrasi dan manajemen basis data',
    accent: 'from-indigo-400 to-purple-500',
    items: [
      { name: 'Laravel Framework', level: 92, members: '01 · 02 · 03' },
      { name: 'RESTful API & MockAPI', level: 90, members: '01 · 02' },
      { name: 'Microservice Architecture', level: 85, members: '01 · 02 · 03' },
      { name: 'MySQL Database Design', level: 91, members: '01 · 02 · 03' },
      { name: 'Pinia & Vue Router', level: 89, members: '01 · 02' }
    ]
  },
  {
    id: 'analysis',
    itemKey: 'tech-analysis',
    title: 'UI/UX, System Analysis & ERP',
    subtitle: 'Riset pengguna, desain sistem, pemodelan UML, dan SAP',
    accent: 'from-pink-400 to-rose-500',
    items: [
      { name: 'Figma & Design Systems', level: 95, members: '01 · 02 · 03' },
      { name: 'System Analysis & SRS', level: 94, members: '01 · 02 · 03' },
      { name: 'UML & Process Modeling', level: 93, members: '01 · 02 · 03' },
      { name: 'User Research & Prototyping', level: 92, members: '03 · 01' },
      { name: 'SAP ERP Fundamentals', level: 86, members: '03' }
    ]
  }
]

function isExternalOrDataUrl(value) {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  return (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:')
  )
}

function toStringArray(value, fallback = []) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean)
  }
  if (typeof value === 'string' && value.trim()) {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return fallback
}

function unwrapPayload(raw) {
  if (!raw || typeof raw !== 'object') return {}
  const nested = raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data) ? raw.data : {}
  return {
    ...nested,
    ...raw,
    // Keep nested fields when top-level is empty/undefined
    title: raw.title || nested.title,
    category: raw.category || nested.category,
    itemKey: raw.itemKey || nested.itemKey,
    apiId: raw.id !== undefined ? String(raw.id) : nested.apiId
  }
}

export function resolveProjectImage(item = {}) {
  if (isExternalOrDataUrl(item.image)) return item.image.trim()
  const key = item.imageKey || item.mockupType || item.itemKey || item.id
  if (key && PROJECT_IMAGE_MAP[key]) return PROJECT_IMAGE_MAP[key]
  if (typeof item.image === 'string' && item.image.trim()) return item.image.trim()
  return ''
}

export function resolveCertificateImage(item = {}) {
  if (isExternalOrDataUrl(item.image)) return item.image.trim()
  const key = item.imageKey || item.itemKey || item.id
  if (key && CERTIFICATE_IMAGE_MAP[key]) return CERTIFICATE_IMAGE_MAP[key]
  if (typeof item.image === 'string' && item.image.trim()) return item.image.trim()
  return ''
}

export function normalizeProject(raw) {
  const merged = unwrapPayload(raw)
  const itemKey = merged.itemKey || merged.id || `proj-${Date.now()}`
  return {
    id: merged.apiId ? String(merged.apiId) : String(itemKey),
    apiId: merged.apiId ? String(merged.apiId) : undefined,
    itemKey: String(itemKey),
    imageKey: merged.imageKey || merged.mockupType || '',
    title: merged.title || 'Untitled Project',
    subtitle: merged.subtitle || '',
    category: merged.category || 'Web App',
    highlight: merged.highlight || 'Proyek Tim TRIVÉA',
    description: merged.description || '',
    techStack: toStringArray(merged.techStack, []),
    contributors: toStringArray(merged.contributors, ['01', '02', '03']),
    demoUrl: merged.demoUrl || '',
    githubUrl: merged.githubUrl || '',
    mockupType: merged.mockupType || 'custom',
    image: resolveProjectImage(merged),
    fileUrl: merged.fileUrl || '',
    fileName: merged.fileName || ''
  }
}

export function normalizeCertificate(raw) {
  const merged = unwrapPayload(raw)
  const itemKey = merged.itemKey || merged.id || `cert-${Date.now()}`
  return {
    id: merged.apiId ? String(merged.apiId) : String(itemKey),
    apiId: merged.apiId ? String(merged.apiId) : undefined,
    itemKey: String(itemKey),
    imageKey: merged.imageKey || '',
    title: merged.title || 'Sertifikat Kompetensi',
    category: merged.category || 'Sertifikat',
    issuer: merged.issuer || '',
    recipientName: merged.recipientName || 'Tim TRIVÉA',
    recipientSlug: merged.recipientSlug || '',
    recipientBadge: merged.recipientBadge || '01',
    recipientNim: merged.recipientNim || '',
    year: String(merged.year || '2026'),
    credentialCode: merged.credentialCode || '-',
    highlight: merged.highlight || 'Terverifikasi',
    description: merged.description || '',
    tags: toStringArray(merged.tags, []),
    image: resolveCertificateImage(merged),
    fileUrl: merged.fileUrl || '',
    fileName: merged.fileName || ''
  }
}

export function normalizeTechStackGroup(raw) {
  const merged = unwrapPayload(raw)
  const itemKey = merged.itemKey || merged.id || `tech-${Date.now()}`
  const items = Array.isArray(merged.items)
    ? merged.items.map((tech) => ({
        name: tech?.name || 'Technology',
        level: Math.max(0, Math.min(100, Number(tech?.level ?? 85))),
        members: tech?.members || '01 · 02 · 03'
      }))
    : []

  return {
    id: merged.apiId ? String(merged.apiId) : String(itemKey),
    apiId: merged.apiId ? String(merged.apiId) : undefined,
    itemKey: String(itemKey),
    title: merged.title || 'Tech Stack',
    subtitle: merged.subtitle || '',
    accent: merged.accent || 'from-sky-400 to-blue-500',
    items
  }
}

export function toSerializableProject(project) {
  return {
    itemKey: project.itemKey || project.id,
    imageKey: project.imageKey || project.mockupType || '',
    title: project.title,
    subtitle: project.subtitle,
    category: project.category,
    highlight: project.highlight,
    description: project.description,
    techStack: Array.isArray(project.techStack) ? project.techStack : [],
    contributors: Array.isArray(project.contributors) ? project.contributors : [],
    demoUrl: project.demoUrl || '',
    githubUrl: project.githubUrl || '',
    mockupType: project.mockupType || 'custom',
    image: isExternalOrDataUrl(project.image) ? project.image : '',
    fileUrl: project.fileUrl || '',
    fileName: project.fileName || ''
  }
}

export function toSerializableCertificate(cert) {
  return {
    itemKey: cert.itemKey || cert.id,
    imageKey: cert.imageKey || '',
    title: cert.title,
    category: cert.category,
    issuer: cert.issuer,
    recipientName: cert.recipientName,
    recipientSlug: cert.recipientSlug,
    recipientBadge: cert.recipientBadge,
    recipientNim: cert.recipientNim,
    year: cert.year,
    credentialCode: cert.credentialCode,
    highlight: cert.highlight,
    description: cert.description,
    tags: Array.isArray(cert.tags) ? cert.tags : [],
    image: isExternalOrDataUrl(cert.image) ? cert.image : '',
    fileUrl: cert.fileUrl || '',
    fileName: cert.fileName || ''
  }
}

export function toSerializableTechStack(group) {
  return {
    itemKey: group.itemKey || group.id,
    title: group.title,
    subtitle: group.subtitle,
    accent: group.accent,
    items: Array.isArray(group.items) ? group.items : []
  }
}

export function toUnifiedPortfolioRecord(type, item) {
  if (type === 'project') {
    const clean = toSerializableProject(item)
    return {
      type: 'project',
      itemKey: clean.itemKey,
      title: clean.title,
      category: clean.category,
      data: clean
    }
  }

  if (type === 'certificate') {
    const clean = toSerializableCertificate(item)
    return {
      type: 'certificate',
      itemKey: clean.itemKey,
      title: clean.title,
      category: clean.category,
      data: clean
    }
  }

  const clean = toSerializableTechStack(item)
  return {
    type: 'techstack',
    itemKey: clean.itemKey,
    title: clean.title,
    category: 'Tech Stack',
    data: clean
  }
}
