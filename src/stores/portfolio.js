import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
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

const STORAGE_KEY = 'trivea_portfolio_data_v7'

const initialProjects = [
  {
    id: 'proj-sipedang',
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

const initialCertificates = [
  // 1. Sertifikat Pelatihan System Analyst (3 orang)
  {
    id: 'cert-pelatihan-sa-najwa',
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

  // 2. Surat Keterangan Hasil Asesmen System Analyst (3 orang)
  {
    id: 'cert-asesmen-sa-najwa',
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

  // 3. Sertifikat SAP Aulia Rahmatika (1 orang)
  {
    id: 'cert-sap-aulia',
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

  // 4. Sertifikat Magang (3 orang)
  {
    id: 'cert-magang-najwa',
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

const techStackGroups = [
  {
    id: 'frontend',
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

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed?.projects) && Array.isArray(parsed?.certificates)) {
      return parsed
    }
  } catch {
    // ignore storage errors
  }
  return null
}

export const usePortfolioStore = defineStore('portfolio', () => {
  const saved = loadSavedData()

  const projects = ref(saved ? saved.projects : structuredClone(initialProjects))
  const certificates = ref(saved ? saved.certificates : structuredClone(initialCertificates))

  const activeTab = ref('projects') // 'projects' | 'certificates' | 'techstack'
  const selectedProjectCategory = ref('Semua')
  const selectedCertCategory = ref('Semua')
  const selectedCertMember = ref('Semua')

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          projects: projects.value,
          certificates: certificates.value
        })
      )
    } catch {
      // ignore quota/private mode errors
    }
  }

  const projectCategories = computed(() => {
    const unique = new Set(projects.value.map((p) => p.category))
    return ['Semua', ...Array.from(unique)]
  })

  const filteredProjects = computed(() => {
    if (selectedProjectCategory.value === 'Semua') return projects.value
    return projects.value.filter((p) => p.category === selectedProjectCategory.value)
  })

  const certificateCategories = [
    'Semua',
    'Pelatihan System Analyst',
    'Hasil Asesmen',
    'Sertifikat SAP',
    'Sertifikat Magang'
  ]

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

  function addProject(payload) {
    projects.value.unshift({
      id: `proj-${Date.now()}`,
      mockupType: 'custom',
      ...payload
    })
    persist()
  }

  function updateProject(id, payload) {
    const idx = projects.value.findIndex((p) => p.id === id)
    if (idx !== -1) {
      projects.value[idx] = { ...projects.value[idx], ...payload }
      persist()
    }
  }

  function deleteProject(id) {
    projects.value = projects.value.filter((p) => p.id !== id)
    persist()
  }

  function addCertificate(payload) {
    certificates.value.unshift({
      id: `cert-${Date.now()}`,
      ...payload
    })
    persist()
  }

  function updateCertificate(id, payload) {
    const idx = certificates.value.findIndex((c) => c.id === id)
    if (idx !== -1) {
      certificates.value[idx] = { ...certificates.value[idx], ...payload }
      persist()
    }
  }

  function deleteCertificate(id) {
    certificates.value = certificates.value.filter((c) => c.id !== id)
    persist()
  }

  function resetDemoData() {
    projects.value = structuredClone(initialProjects)
    certificates.value = structuredClone(initialCertificates)
    selectedProjectCategory.value = 'Semua'
    selectedCertCategory.value = 'Semua'
    selectedCertMember.value = 'Semua'
    persist()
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
    addProject,
    updateProject,
    deleteProject,
    addCertificate,
    updateCertificate,
    deleteCertificate,
    resetDemoData
  }
})
