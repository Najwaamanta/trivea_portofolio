<template>
  <DefaultLayout>
    <section
      class="relative min-h-screen pt-24 sm:pt-28 pb-20 px-4 sm:px-8 hero-studio-backdrop overflow-hidden"
    >
      <!-- Ambient Cosmic Glows -->
      <div class="pointer-events-none absolute -top-36 left-1/4 w-96 h-96 rounded-full bg-blue-600/12 blur-[130px] z-0"></div>
      <div class="pointer-events-none absolute -bottom-36 right-1/4 w-96 h-96 rounded-full bg-pink-600/12 blur-[130px] z-0"></div>

      <!-- PIN LOCK GATE (Direct /cms URL protection) -->
      <div
        v-if="!isCmsUnlocked"
        class="relative z-10 max-w-md mx-auto pt-10 sm:pt-16 pb-10"
      >
        <div class="rounded-3xl bg-[#070b1d]/95 border border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden">
          <div class="h-1 w-full bg-gradient-to-r from-sky-400 via-indigo-500 to-pink-500"></div>

          <form novalidate class="p-6 sm:p-8 space-y-5" @submit.prevent="handleUnlockGate">
            <div class="text-center space-y-3">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400/20 via-indigo-500/20 to-pink-500/20 border border-sky-400/35 flex items-center justify-center text-sky-300 mx-auto shadow-[0_0_24px_rgba(56,189,248,0.18)]">
                <Lock class="w-6 h-6" />
              </div>
              <div>
                <div class="text-[10px] font-mono uppercase tracking-[0.24em] text-sky-300 mb-1">
                  AREA TERPROTEKSI
                </div>
                <h1 class="font-display font-black text-2xl text-white">
                  PIN Akses CMS
                </h1>
                <p class="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  Masukkan PIN tim untuk membuka dashboard pengelolaan Project, Sertifikat, dan Tech Stack.
                </p>
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="gate-cms-pin" class="block text-[11px] font-mono uppercase tracking-wider text-slate-300">
                PIN Akses
              </label>
              <div class="relative">
                <input
                  id="gate-cms-pin"
                  v-model="gatePin"
                  :type="showGatePin ? 'text' : 'password'"
                  autocomplete="off"
                  placeholder="Masukkan PIN..."
                  :class="[
                    'w-full h-[46px] pl-4 pr-11 rounded-xl bg-[#0b1126] border focus:outline-none focus:ring-1 text-sm text-white placeholder:text-slate-500 tracking-wider transition',
                    gateError
                      ? 'border-rose-500/75 ring-1 ring-rose-500/30 focus:border-rose-400 focus:ring-rose-400/40'
                      : 'border-slate-800 focus:border-sky-400/70 focus:ring-sky-400/40'
                  ]"
                  @input="gateError = ''"
                />
                <button
                  type="button"
                  :aria-label="showGatePin ? 'Sembunyikan PIN' : 'Tampilkan PIN'"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-300 transition"
                  @click="showGatePin = !showGatePin"
                >
                  <EyeOff v-if="showGatePin" class="w-4 h-4" />
                  <Eye v-else class="w-4 h-4" />
                </button>
              </div>
              <p v-if="gateError" class="flex items-center gap-1.5 text-[11px] text-rose-400 pt-0.5">
                <AlertCircle class="w-3.5 h-3.5 shrink-0" />
                <span>{{ gateError }}</span>
              </p>
            </div>

            <div class="flex items-center gap-2.5 pt-1">
              <RouterLink
                :to="{ path: '/', hash: '#portfolio' }"
                class="px-4 py-3 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition"
              >
                Kembali
              </RouterLink>
              <button
                type="submit"
                class="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:brightness-110 active:scale-[0.98] text-xs font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition"
              >
                <Unlock class="w-4 h-4" />
                <span>Buka CMS</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <div v-else class="relative z-10 max-w-6xl mx-auto space-y-8">
        <!-- Top Navigation & Status Bar -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div class="flex flex-wrap items-center gap-2.5">
            <RouterLink
              :to="{ path: '/', hash: '#portfolio' }"
              class="px-4 py-2 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-sky-400/50 text-xs font-semibold text-slate-200 flex items-center gap-2 transition"
            >
              <ArrowLeft class="w-4 h-4 text-sky-400" />
              <span>Kembali ke Portfolio</span>
            </RouterLink>

            <RouterLink
              to="/portfolio"
              class="px-3.5 py-2 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-pink-400/50 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition"
            >
              <ExternalLink class="w-3.5 h-3.5 text-pink-400" />
              <span>Lihat Tampilan Publik</span>
            </RouterLink>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span
              :class="[
                'inline-flex items-center gap-2 px-3 py-1.5 rounded-full border',
                isLoading
                  ? 'bg-sky-500/10 border-sky-400/35 text-sky-200'
                  : dataSource === 'mockapi'
                    ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
                    : 'bg-amber-500/10 border-amber-400/30 text-amber-200'
              ]"
            >
              <Loader2 v-if="isLoading" class="w-3 h-3 animate-spin text-sky-400" />
              <span
                v-else
                :class="[
                  'w-2 h-2 rounded-full',
                  dataSource === 'mockapi'
                    ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                    : 'bg-amber-400'
                ]"
              ></span>
              <span v-if="isLoading">Memuat MockAPI...</span>
              <span v-else-if="dataSource === 'mockapi'">MockAPI.io Terhubung</span>
              <span v-else-if="dataSource === 'empty-remote'">MockAPI Kosong</span>
              <span v-else>Mode Lokal</span>
            </span>

            <button
              type="button"
              :disabled="isLoading"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#070b1d]/90 hover:bg-slate-800 border border-slate-800 hover:border-sky-400/40 text-slate-300 hover:text-white disabled:opacity-50 transition"
              @click="handleSync"
            >
              <RefreshCw :class="['w-3 h-3 text-sky-400', isLoading ? 'animate-spin' : '']" />
              <span>Sync</span>
            </button>

            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#070b1d]/90 hover:bg-slate-800 border border-slate-800 hover:border-pink-400/40 text-slate-300 hover:text-white transition"
              @click="isConfigModalOpen = true"
            >
              <Database class="w-3 h-3 text-pink-400" />
              <span>Setup MockAPI</span>
            </button>

            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/35 text-rose-200 hover:text-white transition"
              @click="handleLockCms"
            >
              <Lock class="w-3 h-3" />
              <span>Kunci CMS</span>
            </button>
          </div>
        </div>

        <!-- CMS Page Heading -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div class="space-y-2.5 max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#090f24]/90 border border-sky-400/30 text-[10px] font-mono uppercase tracking-[0.22em] text-sky-300">
              <LayoutDashboard class="w-3.5 h-3.5 text-pink-400" />
              <span>TRIVÉA PORTFOLIO CMS</span>
            </div>
            <h1 class="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              Kelola Konten
              <span class="bg-gradient-to-r from-sky-400 via-indigo-400 to-pink-500 bg-clip-text text-transparent">
                Portfolio
              </span>
            </h1>
            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Tambah, edit, dan hapus data Project, Sertifikat, serta Tech Stack langsung dari antarmuka ini. Setiap perubahan langsung disinkronkan ke MockAPI.io dan otomatis tampil di halaman utama.
            </p>
          </div>

          <button
            type="button"
            class="self-start lg:self-auto px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:brightness-110 active:scale-[0.98] text-xs sm:text-sm font-bold text-white flex items-center gap-2 shadow-lg shadow-blue-600/25 transition shrink-0"
            @click="openCreateModal"
          >
            <Plus class="w-4 h-4" />
            <span>{{ createButtonLabel }}</span>
          </button>
        </div>

        <!-- Summary KPI Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-5 space-y-1.5">
            <div class="flex items-center justify-between text-slate-400">
              <span class="text-[10.5px] font-mono uppercase tracking-wider">Projects</span>
              <FolderKanban class="w-4 h-4 text-sky-400" />
            </div>
            <div class="font-display font-black text-2xl sm:text-3xl text-white">
              {{ projects.length }}
            </div>
            <div class="text-[11px] text-slate-500">Item karya &amp; sistem</div>
          </div>

          <div class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-5 space-y-1.5">
            <div class="flex items-center justify-between text-slate-400">
              <span class="text-[10.5px] font-mono uppercase tracking-wider">Sertifikat</span>
              <Award class="w-4 h-4 text-pink-400" />
            </div>
            <div class="font-display font-black text-2xl sm:text-3xl text-white">
              {{ certificates.length }}
            </div>
            <div class="text-[11px] text-slate-500">Kredensial terverifikasi</div>
          </div>

          <div class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-5 space-y-1.5">
            <div class="flex items-center justify-between text-slate-400">
              <span class="text-[10.5px] font-mono uppercase tracking-wider">Tech Stack</span>
              <Layers class="w-4 h-4 text-indigo-400" />
            </div>
            <div class="font-display font-black text-2xl sm:text-3xl text-white">
              {{ techStackGroups.length }}
            </div>
            <div class="text-[11px] text-slate-500">{{ totalTechItems }} total skill/tools</div>
          </div>

          <div class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-5 space-y-1.5">
            <div class="flex items-center justify-between text-slate-400">
              <span class="text-[10.5px] font-mono uppercase tracking-wider">Penyimpanan</span>
              <Database class="w-4 h-4 text-emerald-400" />
            </div>
            <div class="font-display font-bold text-lg sm:text-xl text-white truncate">
              {{ dataSource === 'mockapi' ? 'MockAPI Cloud' : dataSource === 'empty-remote' ? 'Cloud Kosong' : 'Lokal Browser' }}
            </div>
            <div class="text-[11px] text-slate-500 truncate">
              {{ formattedLastSync }}
            </div>
          </div>
        </div>

        <!-- API Warning Banner -->
        <div
          v-if="apiError"
          class="rounded-2xl bg-amber-500/10 border border-amber-400/35 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-100"
        >
          <div class="flex items-start gap-2.5">
            <AlertCircle class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p class="leading-relaxed">{{ apiError }}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              class="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 font-semibold text-white transition"
              @click="handleSync"
            >
              Sync Ulang
            </button>
            <button
              type="button"
              class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 font-semibold text-sky-300 transition"
              @click="isConfigModalOpen = true"
            >
              Setup MockAPI
            </button>
          </div>
        </div>

        <!-- Main CMS Workspace Card -->
        <div class="rounded-3xl bg-[#070b1d]/95 border border-slate-800/90 shadow-2xl overflow-hidden">
          <!-- Tabs & Search Toolbar -->
          <div class="p-4 sm:p-6 border-b border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <!-- Tabs -->
            <div class="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#0b1126] border border-slate-800/90">
              <button
                type="button"
                :class="[
                  'px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap',
                  cmsTab === 'project'
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-md shadow-blue-600/25'
                    : 'text-slate-400 hover:text-white'
                ]"
                @click="switchTab('project')"
              >
                Projects ({{ projects.length }})
              </button>
              <button
                type="button"
                :class="[
                  'px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap',
                  cmsTab === 'certificate'
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-md shadow-blue-600/25'
                    : 'text-slate-400 hover:text-white'
                ]"
                @click="switchTab('certificate')"
              >
                Certificates ({{ certificates.length }})
              </button>
              <button
                type="button"
                :class="[
                  'px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap',
                  cmsTab === 'techstack'
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-md shadow-blue-600/25'
                    : 'text-slate-400 hover:text-white'
                ]"
                @click="switchTab('techstack')"
              >
                Tech Stack ({{ techStackGroups.length }})
              </button>
            </div>

            <!-- Search & Category Filter -->
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div class="relative min-w-[220px]">
                <Search class="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Cari judul, kategori, penerbit..."
                  class="w-full h-[38px] pl-9 pr-3 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs text-white placeholder:text-slate-500"
                />
              </div>

              <select
                v-if="cmsTab !== 'techstack'"
                v-model="categoryFilter"
                class="h-[38px] px-3 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs text-slate-200"
              >
                <option v-for="cat in activeCategoryOptions" :key="cat" :value="cat">
                  {{ cat === 'Semua' ? 'Semua Kategori' : cat }}
                </option>
              </select>
            </div>
          </div>

          <!-- Loading Skeleton -->
          <div v-if="isLoading" class="p-6 space-y-3 animate-pulse">
            <div v-for="n in 4" :key="n" class="h-16 rounded-2xl bg-slate-800/50"></div>
          </div>

          <!-- LIST: PROJECTS -->
          <div v-else-if="cmsTab === 'project'" class="divide-y divide-slate-800/70">
            <div
              v-for="item in filteredCmsProjects"
              :key="item.id"
              class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition"
            >
              <div class="flex items-start sm:items-center gap-4 min-w-0">
                <div class="w-20 h-14 rounded-xl bg-[#050918] border border-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.title"
                    class="w-full h-full object-cover object-top"
                  />
                  <FolderKanban v-else class="w-5 h-5 text-sky-400/70" />
                </div>

                <div class="min-w-0 space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="font-display font-bold text-sm sm:text-base text-white truncate">
                      {{ item.title }}
                    </h3>
                    <span class="px-2 py-0.5 rounded-full bg-blue-500/15 border border-sky-400/30 text-[10px] font-mono text-sky-300">
                      {{ item.category }}
                    </span>
                    <span
                      v-if="item.apiId"
                      class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[10px] font-mono text-slate-400"
                    >
                      ID #{{ item.apiId }}
                    </span>
                    <span
                      v-if="item.fileUrl"
                      class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-400/35 text-[10px] font-mono text-rose-200"
                    >
                      <FileText class="w-3 h-3" /> PDF
                    </span>
                  </div>
                  <p class="text-xs text-slate-400 truncate max-w-xl">
                    {{ item.subtitle || item.description }}
                  </p>
                  <div class="flex flex-wrap items-center gap-2 text-[10.5px] font-mono text-slate-500">
                    <span>Tim: {{ item.contributors?.join(' · ') || '-' }}</span>
                    <span>•</span>
                    <span>{{ item.techStack?.slice(0, 4).join(', ') || 'Belum ada tech stack' }}</span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-2 shrink-0 sm:pl-4">
                <button
                  type="button"
                  class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-blue-600/20 border border-slate-800 hover:border-sky-400/50 text-xs font-semibold text-sky-200 hover:text-white flex items-center gap-1.5 transition"
                  @click="openEditModal('project', item)"
                >
                  <Pencil class="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/50 text-xs font-semibold text-rose-300 hover:text-rose-100 flex items-center gap-1.5 transition"
                  @click="openDeleteModal('project', item)"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>

            <div v-if="!filteredCmsProjects.length" class="p-12 text-center space-y-3">
              <p class="text-sm text-slate-400">Tidak ada project yang cocok dengan pencarian/filter.</p>
              <button
                type="button"
                class="px-4 py-2 rounded-xl bg-blue-600/20 border border-sky-400/40 text-xs font-semibold text-sky-300 hover:text-white transition"
                @click="openCreateModal"
              >
                + Tambah Project Baru
              </button>
            </div>
          </div>

          <!-- LIST: CERTIFICATES -->
          <div v-else-if="cmsTab === 'certificate'" class="divide-y divide-slate-800/70">
            <div
              v-for="item in filteredCmsCertificates"
              :key="item.id"
              class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition"
            >
              <div class="flex items-start sm:items-center gap-4 min-w-0">
                <div class="w-20 h-14 rounded-xl bg-[#050918] border border-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.title"
                    class="w-full h-full object-cover object-top"
                  />
                  <Award v-else class="w-5 h-5 text-pink-400/70" />
                </div>

                <div class="min-w-0 space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="font-display font-bold text-sm sm:text-base text-white truncate">
                      {{ item.title }}
                    </h3>
                    <span class="px-2 py-0.5 rounded-full bg-pink-500/15 border border-pink-400/30 text-[10px] font-mono text-pink-200">
                      {{ item.category }}
                    </span>
                    <span
                      v-if="item.apiId"
                      class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[10px] font-mono text-slate-400"
                    >
                      ID #{{ item.apiId }}
                    </span>
                    <span
                      v-if="item.fileUrl"
                      class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-400/35 text-[10px] font-mono text-rose-200"
                    >
                      <FileText class="w-3 h-3" /> PDF
                    </span>
                  </div>
                  <p class="text-xs text-slate-400 truncate max-w-xl">
                    {{ item.issuer }}
                  </p>
                  <div class="flex flex-wrap items-center gap-2 text-[10.5px] font-mono text-slate-500">
                    <span class="text-sky-300">{{ item.recipientName }} ({{ item.recipientBadge }})</span>
                    <span>•</span>
                    <span>{{ item.year }}</span>
                    <span v-if="item.credentialCode && item.credentialCode !== '-'">• {{ item.credentialCode }}</span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-2 shrink-0 sm:pl-4">
                <button
                  type="button"
                  class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-blue-600/20 border border-slate-800 hover:border-sky-400/50 text-xs font-semibold text-sky-200 hover:text-white flex items-center gap-1.5 transition"
                  @click="openEditModal('certificate', item)"
                >
                  <Pencil class="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/50 text-xs font-semibold text-rose-300 hover:text-rose-100 flex items-center gap-1.5 transition"
                  @click="openDeleteModal('certificate', item)"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>

            <div v-if="!filteredCmsCertificates.length" class="p-12 text-center space-y-3">
              <p class="text-sm text-slate-400">Tidak ada sertifikat yang cocok dengan pencarian/filter.</p>
              <button
                type="button"
                class="px-4 py-2 rounded-xl bg-pink-600/20 border border-pink-400/40 text-xs font-semibold text-pink-200 hover:text-white transition"
                @click="openCreateModal"
              >
                + Tambah Sertifikat Baru
              </button>
            </div>
          </div>

          <!-- LIST: TECH STACK -->
          <div v-else class="divide-y divide-slate-800/70">
            <div
              v-for="group in filteredCmsTechStacks"
              :key="group.id"
              class="p-5 space-y-4 hover:bg-white/[0.02] transition"
            >
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="space-y-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span :class="['w-8 h-2 rounded-full bg-gradient-to-r shrink-0', group.accent]"></span>
                    <h3 class="font-display font-bold text-base text-white truncate">
                      {{ group.title }}
                    </h3>
                    <span class="px-2 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[10px] font-mono text-indigo-200">
                      {{ group.items?.length || 0 }} Item
                    </span>
                    <span
                      v-if="group.apiId"
                      class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[10px] font-mono text-slate-400"
                    >
                      ID #{{ group.apiId }}
                    </span>
                  </div>
                  <p class="text-xs text-slate-400">{{ group.subtitle }}</p>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-blue-600/20 border border-slate-800 hover:border-sky-400/50 text-xs font-semibold text-sky-200 hover:text-white flex items-center gap-1.5 transition"
                    @click="openEditModal('techstack', group)"
                  >
                    <Pencil class="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/50 text-xs font-semibold text-rose-300 hover:text-rose-100 flex items-center gap-1.5 transition"
                    @click="openDeleteModal('techstack', group)"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <div
                  v-for="tech in group.items"
                  :key="tech.name"
                  class="px-3 py-2 rounded-xl bg-[#0b1126] border border-slate-800/80 flex items-center justify-between gap-2 text-xs"
                >
                  <span class="text-slate-200 font-medium truncate">{{ tech.name }}</span>
                  <span class="font-mono text-[10px] text-sky-300 shrink-0">{{ tech.level }}%</span>
                </div>
              </div>
            </div>

            <div v-if="!filteredCmsTechStacks.length" class="p-12 text-center space-y-3">
              <p class="text-sm text-slate-400">Tidak ada grup Tech Stack yang cocok.</p>
              <button
                type="button"
                class="px-4 py-2 rounded-xl bg-indigo-600/20 border border-indigo-400/40 text-xs font-semibold text-indigo-200 hover:text-white transition"
                @click="openCreateModal"
              >
                + Tambah Grup Tech Stack
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Create / Edit Form Modal -->
      <CmsItemFormModal
        :open="isFormOpen"
        :type="formType"
        :initial-item="editingItem"
        :saving="isSaving"
        :source="dataSource"
        @close="closeFormModal"
        @save="handleSaveItem"
      />

      <!-- Delete Confirmation Modal -->
      <CmsConfirmDeleteModal
        :open="isDeleteOpen"
        :type="deletingType"
        :item-title="deletingItem?.title || ''"
        :loading="isDeleting"
        :source="dataSource"
        @close="closeDeleteModal"
        @confirm="handleConfirmDelete"
      />

      <!-- MockAPI Config Modal -->
      <MockApiConfigModal
        :open="isConfigModalOpen"
        @close="isConfigModalOpen = false"
      />

      <!-- Toast Feedback -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-2"
      >
        <div
          v-if="toast"
          :class="[
            'fixed bottom-6 right-6 z-[150] max-w-sm px-4 py-3 rounded-2xl border shadow-2xl flex items-center gap-2.5 text-xs font-medium',
            toast.type === 'error'
              ? 'bg-[#1a0912] border-rose-500/50 text-rose-100'
              : 'bg-[#071514] border-emerald-500/50 text-emerald-100'
          ]"
        >
          <AlertCircle v-if="toast.type === 'error'" class="w-4 h-4 text-rose-400 shrink-0" />
          <CheckCircle2 v-else class="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{{ toast.message }}</span>
        </div>
      </Transition>
    </section>
  </DefaultLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  ArrowLeft,
  ExternalLink,
  LayoutDashboard,
  Plus,
  Search,
  Pencil,
  Trash2,
  FolderKanban,
  Award,
  Layers,
  Database,
  RefreshCw,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  FileText
} from 'lucide-vue-next'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import CmsItemFormModal from '@/components/cms/CmsItemFormModal.vue'
import CmsConfirmDeleteModal from '@/components/cms/CmsConfirmDeleteModal.vue'
import MockApiConfigModal from '@/components/ui/MockApiConfigModal.vue'
import { usePortfolioStore } from '@/stores/portfolio'
import { useCmsAuth } from '@/composables/useCmsAuth'

const router = useRouter()
const { isCmsUnlocked, unlockCms, lockCms } = useCmsAuth()

const gatePin = ref('')
const showGatePin = ref(false)
const gateError = ref('')

function handleUnlockGate() {
  if (!gatePin.value.trim()) {
    gateError.value = 'PIN akses wajib diisi.'
    return
  }
  const res = unlockCms(gatePin.value)
  if (!res.ok) {
    gateError.value = res.error
    gatePin.value = ''
    return
  }
  gatePin.value = ''
  gateError.value = ''
}

function handleLockCms() {
  lockCms()
  router.push({ path: '/', hash: '#portfolio' })
}

const portfolioStore = usePortfolioStore()
const {
  projects,
  certificates,
  techStackGroups,
  projectCategories,
  certificateCategories,
  isLoading,
  isSaving,
  isDeleting,
  apiError,
  dataSource,
  lastSyncedAt
} = storeToRefs(portfolioStore)

const cmsTab = ref('project') // 'project' | 'certificate' | 'techstack'
const searchQuery = ref('')
const categoryFilter = ref('Semua')
const isConfigModalOpen = ref(false)

// Form Modal State
const isFormOpen = ref(false)
const formType = ref('project')
const editingItem = ref(null)

// Delete Modal State
const isDeleteOpen = ref(false)
const deletingType = ref('project')
const deletingItem = ref(null)

// Toast
const toast = ref(null)
let toastTimer = null

function showToast(message, type = 'success') {
  toast.value = { message, type }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = null
  }, 4000)
}

const totalTechItems = computed(() =>
  techStackGroups.value.reduce((sum, group) => sum + (group.items?.length || 0), 0)
)

const createButtonLabel = computed(() => {
  if (cmsTab.value === 'certificate') return 'Tambah Sertifikat'
  if (cmsTab.value === 'techstack') return 'Tambah Tech Stack'
  return 'Tambah Project'
})

const activeCategoryOptions = computed(() =>
  cmsTab.value === 'certificate' ? certificateCategories.value : projectCategories.value
)

const formattedLastSync = computed(() => {
  if (!lastSyncedAt.value) return 'Belum sync cloud'
  const date = new Date(lastSyncedAt.value)
  if (Number.isNaN(date.getTime())) return 'Tersinkron'
  return `Sync: ${new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(date)}`
})

const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

const filteredCmsProjects = computed(() =>
  projects.value.filter((item) => {
    const matchCat = categoryFilter.value === 'Semua' || item.category === categoryFilter.value
    if (!matchCat) return false
    if (!normalizedQuery.value) return true
    const haystack = [
      item.title,
      item.subtitle,
      item.category,
      item.highlight,
      ...(item.techStack || [])
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(normalizedQuery.value)
  })
)

const filteredCmsCertificates = computed(() =>
  certificates.value.filter((item) => {
    const matchCat = categoryFilter.value === 'Semua' || item.category === categoryFilter.value
    if (!matchCat) return false
    if (!normalizedQuery.value) return true
    const haystack = [
      item.title,
      item.category,
      item.issuer,
      item.recipientName,
      item.year,
      item.credentialCode,
      ...(item.tags || [])
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(normalizedQuery.value)
  })
)

const filteredCmsTechStacks = computed(() =>
  techStackGroups.value.filter((group) => {
    if (!normalizedQuery.value) return true
    const haystack = [
      group.title,
      group.subtitle,
      ...(group.items || []).map((t) => `${t.name} ${t.members}`)
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(normalizedQuery.value)
  })
)

function switchTab(nextTab) {
  cmsTab.value = nextTab
  categoryFilter.value = 'Semua'
  searchQuery.value = ''
}

function openCreateModal() {
  formType.value = cmsTab.value
  editingItem.value = null
  isFormOpen.value = true
}

function openEditModal(type, item) {
  formType.value = type
  editingItem.value = item
  isFormOpen.value = true
}

function closeFormModal() {
  if (isSaving.value) return
  isFormOpen.value = false
  editingItem.value = null
}

async function handleSaveItem(payload) {
  const isEdit = Boolean(editingItem.value)
  const result = isEdit
    ? await portfolioStore.updatePortfolioItem(formType.value, editingItem.value, payload)
    : await portfolioStore.createPortfolioItem(formType.value, payload)

  if (!result.ok) {
    showToast(result.error || 'Gagal menyimpan perubahan.', 'error')
    return
  }

  isFormOpen.value = false
  editingItem.value = null
  const label = isEdit ? 'diperbarui' : 'ditambahkan'
  const dest = result.source === 'mockapi' ? 'MockAPI.io' : 'penyimpanan lokal'
  showToast(`Data berhasil ${label} di ${dest}!`, 'success')
}

function openDeleteModal(type, item) {
  deletingType.value = type
  deletingItem.value = item
  isDeleteOpen.value = true
}

function closeDeleteModal() {
  if (isDeleting.value) return
  isDeleteOpen.value = false
  deletingItem.value = null
}

async function handleConfirmDelete() {
  if (!deletingItem.value) return
  const title = deletingItem.value.title
  const result = await portfolioStore.deletePortfolioItem(deletingType.value, deletingItem.value)

  if (!result.ok) {
    showToast(result.error || 'Gagal menghapus data.', 'error')
    return
  }

  isDeleteOpen.value = false
  deletingItem.value = null
  const dest = result.source === 'mockapi' ? 'MockAPI.io' : 'penyimpanan lokal'
  showToast(`"${title}" berhasil dihapus dari ${dest}.`, 'success')
}

async function handleSync() {
  const res = await portfolioStore.fetchPortfolioData({ force: true })
  if (res.ok && res.source === 'mockapi') {
    showToast('Data berhasil disinkronkan dari MockAPI.io.', 'success')
  } else if (res.error) {
    showToast(res.error, 'error')
  }
}

onMounted(() => {
  portfolioStore.fetchPortfolioData()
})
</script>
