<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-[135] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden overscroll-none"
        role="dialog"
        aria-modal="true"
        :aria-label="modalTitle"
        @click.self="!saving && $emit('close')"
      >
        <div
          class="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-3xl bg-[#070b1d] border border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.92)] overflow-clip"
          @click.stop
        >
          <!-- Top Gradient Accent -->
          <div class="h-1 w-full shrink-0 bg-gradient-to-r from-sky-400 via-indigo-500 to-pink-500"></div>

          <!-- Header -->
          <div class="px-6 py-5 border-b border-slate-800/80 flex items-start justify-between gap-4 shrink-0">
            <div class="space-y-1">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-sky-400/30 text-[10px] font-mono uppercase tracking-[0.2em] text-sky-300">
                <span>{{ isEditMode ? 'EDIT KONTEN' : 'TAMBAH KONTEN BARU' }}</span>
                <span>•</span>
                <span>{{ typeBadge }}</span>
              </div>
              <h3 class="font-display font-black text-xl sm:text-2xl text-white">
                {{ modalTitle }}
              </h3>
            </div>

            <button
              type="button"
              :disabled="saving"
              aria-label="Tutup form CMS"
              class="w-9 h-9 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition disabled:opacity-50 shrink-0"
              @click="$emit('close')"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Scrollable Form Body -->
          <form
            id="cms-item-form"
            ref="formScrollRef"
            novalidate
            class="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 space-y-5"
            @submit.prevent="handleSubmit"
          >
            <!-- Inline Error Alert -->
            <div
              v-if="formError"
              class="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-200 flex items-start gap-2.5"
            >
              <AlertCircle class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{{ formError }}</span>
            </div>

            <!-- ==================== PROJECT FORM ==================== -->
            <div v-if="type === 'project'" key="cms-section-project" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Judul Proyek <span class="text-pink-400">*</span>
                  </label>
                  <input
                    v-model="projectForm.title"
                    type="text"
                    placeholder="Contoh: Website SIPEDANG"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label for="cms-project-category" class="block text-xs font-medium text-slate-300 mb-1.5">
                    Kategori <span class="text-pink-400">*</span>
                  </label>
                  <div class="relative">
                    <select
                      id="cms-project-category"
                      v-model="projectForm.category"
                      class="w-full h-[42px] pl-3.5 pr-10 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white appearance-none cursor-pointer transition"
                    >
                      <option
                        v-for="cat in projectCategoryOptions"
                        :key="cat"
                        :value="cat"
                        class="bg-[#0b1126] text-white"
                      >
                        {{ cat }}
                      </option>
                    </select>
                    <ChevronDown class="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Subjudul / Tagline <span class="text-pink-400">*</span>
                  </label>
                  <input
                    v-model="projectForm.subtitle"
                    type="text"
                    placeholder="Ringkasan singkat sistem atau aplikasi"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Badge Highlight
                  </label>
                  <input
                    v-model="projectForm.highlight"
                    type="text"
                    placeholder="Contoh: Arsitektur Microservice Terintegrasi"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-medium text-slate-300 mb-1.5">
                  Deskripsi Proyek <span class="text-pink-400">*</span>
                </label>
                <textarea
                  v-model="projectForm.description"
                  rows="3"
                  placeholder="Jelaskan fitur utama, masalah yang diselesaikan, dan tujuan proyek..."
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500 resize-none leading-relaxed"
                ></textarea>
              </div>

              <div>
                <label class="block text-xs font-medium text-slate-300 mb-1.5">
                  Teknologi (pisahkan dengan koma)
                </label>
                <input
                  v-model="projectForm.techStackInput"
                  type="text"
                  placeholder="Vue.js 3, Laravel, REST API, MySQL, Tailwind CSS"
                  class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                />
                <div v-if="parsedProjectTechStack.length" class="flex flex-wrap gap-1.5 mt-2">
                  <span
                    v-for="tech in parsedProjectTechStack"
                    :key="tech"
                    class="px-2.5 py-1 rounded-md bg-blue-500/10 border border-sky-400/30 text-[10px] font-mono text-sky-200"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>

              <!-- Contributors Toggle -->
              <div>
                <label class="block text-xs font-medium text-slate-300 mb-2">
                  Kontributor Tim <span class="text-pink-400">*</span>
                </label>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="member in teamMembers"
                    :key="member.badge"
                    type="button"
                    :class="[
                      'px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-2',
                      projectForm.contributors.includes(member.badge)
                        ? 'bg-gradient-to-r from-blue-600/25 via-indigo-600/25 to-pink-600/25 border-sky-400/60 text-white'
                        : 'bg-[#0b1126] border-slate-800 text-slate-400 hover:text-white'
                    ]"
                    @click="toggleContributor(member.badge)"
                  >
                    <span class="font-mono text-[10px] text-sky-300">{{ member.badge }}</span>
                    <span>{{ member.name.split(' ')[0] }}</span>
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    URL GitHub / Prototype Figma
                  </label>
                  <input
                    v-model="projectForm.githubUrl"
                    type="url"
                    placeholder="https://github.com/..."
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs font-mono text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    URL Live Demo (opsional)
                  </label>
                  <input
                    v-model="projectForm.demoUrl"
                    type="url"
                    placeholder="https://..."
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs font-mono text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <!-- Unified File Upload (Image or PDF) -->
              <div class="relative p-4 rounded-2xl bg-[#0b1126]/80 border border-slate-800/90 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-sky-300">
                    File / Gambar Preview Proyek
                  </div>
                  <span
                    v-if="projectUploadMeta"
                    :class="[
                      'text-[10.5px] font-mono truncate max-w-[280px]',
                      !projectPreviewSrc && projectPdfStorage === 'browser-local'
                        ? 'text-amber-300'
                        : 'text-emerald-300'
                    ]"
                  >
                    {{ projectUploadMeta }}
                  </span>
                </div>

                <input
                  id="cms-project-file-input"
                  ref="projectFileInputRef"
                  key="cms-project-file-input"
                  type="file"
                  accept="image/*,application/pdf,.jpg,.jpeg,.png,.webp,.gif,.bmp,.jfif,.avif,.pdf"
                  class="hidden"
                  @change="handleProjectFileChange"
                />

                <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <!-- Dropzone / Upload Area -->
                  <div class="sm:col-span-7">
                    <label
                      for="cms-project-file-input"
                      :class="[
                        'w-full min-h-[124px] p-4 rounded-xl border border-dashed flex flex-col items-center justify-center gap-2 text-center transition select-none',
                        isProcessingImage || isProcessingPdf
                          ? 'opacity-60 pointer-events-none bg-[#070b1d] border-slate-700 text-slate-300'
                          : isDraggingImage
                            ? 'bg-sky-500/15 border-sky-400 text-white cursor-pointer'
                            : 'bg-[#070b1d] border-slate-700 hover:border-sky-400/60 hover:bg-sky-500/[0.04] text-slate-300 cursor-pointer'
                      ]"
                      @dragover.prevent="isDraggingImage = true"
                      @dragleave.prevent="isDraggingImage = false"
                      @drop.prevent="handleProjectImageDrop"
                    >
                      <div class="w-10 h-10 rounded-xl bg-blue-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                        <Loader2 v-if="isProcessingImage || isProcessingPdf" class="w-5 h-5 animate-spin" />
                        <UploadCloud v-else class="w-5 h-5" />
                      </div>
                      <div class="space-y-0.5">
                        <div class="text-xs font-semibold text-white">
                          {{
                            isProcessingImage || isProcessingPdf
                              ? 'Memproses file...'
                              : projectPreviewSrc || projectForm.fileUrl
                                ? 'Klik atau tarik file untuk mengganti'
                                : 'Klik atau tarik gambar / PDF ke sini'
                          }}
                        </div>
                        <div class="text-[10.5px] text-slate-500">
                          Format JPG, PNG, WebP, atau PDF • Otomatis dioptimalkan
                        </div>
                      </div>
                    </label>

                    <div v-if="projectPreviewSrc || projectForm.fileUrl" class="flex flex-wrap items-center gap-2 mt-2.5">
                      <label
                        for="cms-project-file-input"
                        class="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-sky-200 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <UploadCloud class="w-3.5 h-3.5" />
                        <span>Ganti File</span>
                      </label>
                      <button
                        v-if="projectForm.fileUrl"
                        type="button"
                        class="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-[11px] font-semibold text-rose-200 hover:text-white flex items-center gap-1.5 transition"
                        @click="previewPdfFile(projectForm.fileUrl, projectForm.fileName || projectForm.title, 'project')"
                      >
                        <FileText class="w-3.5 h-3.5" />
                        <span>Buka PDF ↗</span>
                      </button>
                      <button
                        type="button"
                        class="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-[11px] font-semibold text-rose-300 hover:text-rose-100 flex items-center gap-1.5 transition"
                        @click="clearProjectUpload"
                      >
                        <Trash2 class="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>

                    <p
                      v-if="projectPdfStorage === 'browser-local' && projectForm.fileUrl"
                      class="mt-2 text-[10.5px] text-amber-300/90 leading-relaxed"
                    >
                      PDF berukuran besar disimpan di browser ini (maks 10 MB) agar tidak melewati batas 100 KB MockAPI.
                    </p>

                    <p v-if="projectImageError || projectPdfError" class="mt-2 flex items-start gap-1.5 text-[11px] text-rose-400">
                      <AlertCircle class="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{{ projectImageError || projectPdfError }}</span>
                    </p>
                  </div>

                  <!-- Live Preview Box -->
                  <div class="sm:col-span-5">
                    <div class="relative h-[124px] rounded-xl bg-[#050918] border border-slate-800 overflow-hidden flex items-center justify-center">
                      <img
                        v-if="projectPreviewSrc"
                        :src="projectPreviewSrc"
                        alt="Preview gambar proyek"
                        :class="[
                          'w-full h-full',
                          projectForm.fileUrl ? 'object-contain bg-[#050918]' : 'object-cover object-top'
                        ]"
                      />
                      <div
                        v-else-if="projectForm.fileUrl"
                        class="flex flex-col items-center gap-1.5 px-3 text-center"
                      >
                        <div class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/35 flex items-center justify-center text-rose-300">
                          <FileText class="w-5 h-5" />
                        </div>
                        <span class="text-[9.5px] font-mono uppercase tracking-wider text-rose-200">
                          DOKUMEN PDF
                        </span>
                        <span class="text-[10px] text-slate-400 truncate max-w-[160px]">
                          {{ projectForm.fileName || 'dokumen.pdf' }}
                        </span>
                      </div>
                      <div v-else class="flex flex-col items-center gap-1.5 text-slate-500 px-3 text-center">
                        <ImageIcon class="w-5 h-5 opacity-60" />
                        <span class="text-[10px] font-mono">Belum ada file</span>
                      </div>

                      <span
                        v-if="projectPreviewSrc && projectForm.fileUrl"
                        class="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-600/90 border border-rose-300/40 text-[9px] font-mono font-bold text-white shadow"
                      >
                        <FileText class="w-2.5 h-2.5" />
                        <span>PDF</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ==================== CERTIFICATE FORM ==================== -->
            <div v-else-if="type === 'certificate'" key="cms-section-certificate" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Judul Sertifikat <span class="text-pink-400">*</span>
                  </label>
                  <input
                    v-model="certForm.title"
                    type="text"
                    placeholder="Contoh: Sertifikat Pelatihan UI/UX"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label for="cms-cert-category" class="block text-xs font-medium text-slate-300 mb-1.5">
                    Kategori <span class="text-pink-400">*</span>
                  </label>
                  <input
                    id="cms-cert-category"
                    v-model="certForm.category"
                    type="text"
                    placeholder="Contoh: Sertifikat Magang, Pelatihan, Kompetisi..."
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Penerbit / Lembaga <span class="text-pink-400">*</span>
                  </label>
                  <input
                    v-model="certForm.issuer"
                    type="text"
                    placeholder="Contoh: LSP Informatika • BNSP"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Pilih Anggota Penerima (Auto-fill)
                  </label>
                  <select
                    v-model="certForm.recipientSlug"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white"
                    @change="applyTeamMemberPreset"
                  >
                    <option value="">Kustom / Pilih Anggota...</option>
                    <option
                      v-for="member in teamMembers"
                      :key="member.slug"
                      :value="member.slug"
                    >
                      {{ member.badge }} — {{ member.name }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div class="sm:col-span-2">
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Nama Lengkap Penerima <span class="text-pink-400">*</span>
                  </label>
                  <input
                    v-model="certForm.recipientName"
                    type="text"
                    placeholder="Nama penerima sertifikat"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label for="cms-cert-year" class="block text-xs font-medium text-slate-300 mb-1.5">
                    Tahun <span class="text-pink-400">*</span>
                  </label>
                  <input
                    id="cms-cert-year"
                    v-model="certForm.year"
                    type="text"
                    inputmode="numeric"
                    pattern="[0-9]{4}"
                    maxlength="4"
                    placeholder="2026"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs font-mono text-white placeholder:text-slate-500"
                    @keydown="handleYearKeydown"
                    @input="handleYearInput"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">NIM</label>
                  <input
                    v-model="certForm.recipientNim"
                    type="text"
                    placeholder="1020423xxxxx"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs font-mono text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">Kode Anggota</label>
                  <input
                    v-model="certForm.recipientBadge"
                    type="text"
                    placeholder="01 / 02 / 03"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs font-mono text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">Kode Kredensial</label>
                  <input
                    v-model="certForm.credentialCode"
                    type="text"
                    placeholder="No. Sertifikat"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs font-mono text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-medium text-slate-300 mb-1.5">Badge Highlight</label>
                <input
                  v-model="certForm.highlight"
                  type="text"
                  placeholder="Contoh: KOMPETEN • Skema Analis Sistem"
                  class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div>
                <label class="block text-xs font-medium text-slate-300 mb-1.5">Deskripsi</label>
                <textarea
                  v-model="certForm.description"
                  rows="3"
                  placeholder="Ringkasan pencapaian, durasi, tanggal penyelenggaraan..."
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500 resize-none leading-relaxed"
                ></textarea>
              </div>

              <div>
                <label class="block text-xs font-medium text-slate-300 mb-1.5">
                  Tags (pisahkan dengan koma)
                </label>
                <input
                  v-model="certForm.tagsInput"
                  type="text"
                  placeholder="BNSP, System Analyst, Kompeten"
                  class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-pink-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                />
                <div v-if="parsedCertTags.length" class="flex flex-wrap gap-1.5 mt-2">
                  <span
                    v-for="tag in parsedCertTags"
                    :key="tag"
                    class="px-2.5 py-1 rounded-md bg-pink-500/10 border border-pink-400/30 text-[10px] font-mono text-pink-200"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>

              <!-- Unified File Upload (Image or PDF) -->
              <div class="relative p-4 rounded-2xl bg-[#0b1126]/80 border border-slate-800/90 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-pink-300">
                    File / Gambar Sertifikat
                  </div>
                  <span
                    v-if="certUploadMeta"
                    :class="[
                      'text-[10.5px] font-mono truncate max-w-[280px]',
                      !certPreviewSrc && certPdfStorage === 'browser-local'
                        ? 'text-amber-300'
                        : 'text-emerald-300'
                    ]"
                  >
                    {{ certUploadMeta }}
                  </span>
                </div>

                <input
                  id="cms-cert-file-input"
                  ref="certFileInputRef"
                  key="cms-cert-file-input"
                  type="file"
                  accept="image/*,application/pdf,.jpg,.jpeg,.png,.webp,.gif,.bmp,.jfif,.avif,.pdf"
                  class="hidden"
                  @change="handleCertFileChange"
                />

                <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <!-- Dropzone / Upload Area -->
                  <div class="sm:col-span-7">
                    <label
                      for="cms-cert-file-input"
                      :class="[
                        'w-full min-h-[124px] p-4 rounded-xl border border-dashed flex flex-col items-center justify-center gap-2 text-center transition select-none',
                        isProcessingImage || isProcessingPdf
                          ? 'opacity-60 pointer-events-none bg-[#070b1d] border-slate-700 text-slate-300'
                          : isDraggingImage
                            ? 'bg-pink-500/15 border-pink-400 text-white cursor-pointer'
                            : 'bg-[#070b1d] border-slate-700 hover:border-pink-400/60 hover:bg-pink-500/[0.04] text-slate-300 cursor-pointer'
                      ]"
                      @dragover.prevent="isDraggingImage = true"
                      @dragleave.prevent="isDraggingImage = false"
                      @drop.prevent="handleCertImageDrop"
                    >
                      <div class="w-10 h-10 rounded-xl bg-pink-500/15 border border-pink-400/30 flex items-center justify-center text-pink-300">
                        <Loader2 v-if="isProcessingImage || isProcessingPdf" class="w-5 h-5 animate-spin" />
                        <UploadCloud v-else class="w-5 h-5" />
                      </div>
                      <div class="space-y-0.5">
                        <div class="text-xs font-semibold text-white">
                          {{
                            isProcessingImage || isProcessingPdf
                              ? 'Memproses file...'
                              : certPreviewSrc || certForm.fileUrl
                                ? 'Klik atau tarik file untuk mengganti'
                                : 'Klik atau tarik gambar / PDF ke sini'
                          }}
                        </div>
                        <div class="text-[10.5px] text-slate-500">
                          Format JPG, PNG, WebP, atau PDF • Otomatis dioptimalkan
                        </div>
                      </div>
                    </label>

                    <div v-if="certPreviewSrc || certForm.fileUrl" class="flex flex-wrap items-center gap-2 mt-2.5">
                      <label
                        for="cms-cert-file-input"
                        class="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-pink-200 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <UploadCloud class="w-3.5 h-3.5" />
                        <span>Ganti File</span>
                      </label>
                      <button
                        v-if="certForm.fileUrl"
                        type="button"
                        class="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-[11px] font-semibold text-rose-200 hover:text-white flex items-center gap-1.5 transition"
                        @click="previewPdfFile(certForm.fileUrl, certForm.fileName || certForm.title, 'certificate')"
                      >
                        <FileText class="w-3.5 h-3.5" />
                        <span>Buka PDF ↗</span>
                      </button>
                      <button
                        type="button"
                        class="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-[11px] font-semibold text-rose-300 hover:text-rose-100 flex items-center gap-1.5 transition"
                        @click="clearCertUpload"
                      >
                        <Trash2 class="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>

                    <p
                      v-if="certPdfStorage === 'browser-local' && certForm.fileUrl"
                      class="mt-2 text-[10.5px] text-amber-300/90 leading-relaxed"
                    >
                      PDF berukuran besar disimpan di browser ini (maks 10 MB) agar tidak melewati batas 100 KB MockAPI.
                    </p>

                    <p v-if="certImageError || certPdfError" class="mt-2 flex items-start gap-1.5 text-[11px] text-rose-400">
                      <AlertCircle class="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{{ certImageError || certPdfError }}</span>
                    </p>
                  </div>

                  <!-- Live Preview Box -->
                  <div class="sm:col-span-5">
                    <div class="relative h-[124px] rounded-xl bg-[#050918] border border-slate-800 overflow-hidden flex items-center justify-center">
                      <img
                        v-if="certPreviewSrc"
                        :src="certPreviewSrc"
                        alt="Preview sertifikat"
                        class="w-full h-full object-contain bg-[#050918]"
                      />
                      <div
                        v-else-if="certForm.fileUrl"
                        class="flex flex-col items-center gap-1.5 px-3 text-center"
                      >
                        <div class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/35 flex items-center justify-center text-rose-300">
                          <FileText class="w-5 h-5" />
                        </div>
                        <span class="text-[9.5px] font-mono uppercase tracking-wider text-rose-200">
                          DOKUMEN PDF
                        </span>
                        <span class="text-[10px] text-slate-400 truncate max-w-[160px]">
                          {{ certForm.fileName || 'sertifikat.pdf' }}
                        </span>
                      </div>
                      <div v-else class="flex flex-col items-center gap-1.5 text-slate-500 px-3 text-center">
                        <ImageIcon class="w-5 h-5 opacity-60" />
                        <span class="text-[10px] font-mono">Belum ada file</span>
                      </div>

                      <span
                        v-if="certPreviewSrc && certForm.fileUrl"
                        class="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-600/90 border border-rose-300/40 text-[9px] font-mono font-bold text-white shadow"
                      >
                        <FileText class="w-2.5 h-2.5" />
                        <span>PDF</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ==================== TECH STACK GROUP FORM ==================== -->
            <div v-else key="cms-section-techstack" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Judul Grup Tech Stack <span class="text-pink-400">*</span>
                  </label>
                  <input
                    v-model="techForm.title"
                    type="text"
                    placeholder="Contoh: Frontend & Interactive UI"
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label class="block text-xs font-medium text-slate-300 mb-1.5">
                    Subjudul / Deskripsi Singkat
                  </label>
                  <input
                    v-model="techForm.subtitle"
                    type="text"
                    placeholder="Framework modern, animasi halus..."
                    class="w-full h-[42px] px-3.5 rounded-xl bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <!-- Gradient Accent Swatches -->
              <div>
                <label class="block text-xs font-medium text-slate-300 mb-2">
                  Warna Aksen Progress Bar
                </label>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="preset in TECH_ACCENT_PRESETS"
                    :key="preset.value"
                    type="button"
                    :class="[
                      'px-3 py-2 rounded-xl border text-xs flex items-center gap-2 transition',
                      techForm.accent === preset.value
                        ? 'bg-slate-800/80 border-sky-400/60 text-white'
                        : 'bg-[#0b1126] border-slate-800 text-slate-400 hover:text-white'
                    ]"
                    @click="techForm.accent = preset.value"
                  >
                    <span :class="['w-6 h-2.5 rounded-full bg-gradient-to-r', preset.value]"></span>
                    <span class="text-[11px] font-mono">{{ preset.label }}</span>
                  </button>
                </div>
              </div>

              <!-- Dynamic Tech Items Editor -->
              <div class="p-4 rounded-2xl bg-[#0b1126]/80 border border-slate-800/90 space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <div class="text-[11px] font-mono uppercase tracking-wider text-sky-300 font-semibold">
                      Daftar Teknologi ({{ techForm.items.length }})
                    </div>
                    <p class="text-[11px] text-slate-500">Atur nama tool/framework, tingkat penguasaan (%), dan kode anggota.</p>
                  </div>
                  <button
                    type="button"
                    class="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-sky-400/40 text-xs font-semibold text-sky-200 flex items-center gap-1.5 transition shrink-0"
                    @click="addTechRow"
                  >
                    <Plus class="w-3.5 h-3.5" />
                    <span>Tambah Item</span>
                  </button>
                </div>

                <div class="space-y-3">
                  <div
                    v-for="(row, idx) in techForm.items"
                    :key="`tech-row-${idx}`"
                    class="p-3.5 rounded-xl bg-[#070b1d] border border-slate-800/90 space-y-2.5"
                  >
                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                      <div class="sm:col-span-6">
                        <input
                          v-model="row.name"
                          type="text"
                          placeholder="Nama teknologi (mis. Docker)"
                          class="w-full h-[38px] px-3 rounded-lg bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs text-white placeholder:text-slate-500"
                        />
                      </div>
                      <div class="sm:col-span-4">
                        <input
                          v-model="row.members"
                          type="text"
                          placeholder="01 · 02 · 03"
                          class="w-full h-[38px] px-3 rounded-lg bg-[#0b1126] border border-slate-800 focus:border-sky-400/70 focus:outline-none text-xs font-mono text-sky-200 placeholder:text-slate-500"
                        />
                      </div>
                      <div class="sm:col-span-2 flex items-center justify-end gap-1.5">
                        <span class="text-xs font-mono font-bold text-white">{{ row.level }}%</span>
                        <button
                          type="button"
                          :disabled="techForm.items.length <= 1"
                          class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/40 text-slate-500 hover:text-rose-300 flex items-center justify-center disabled:opacity-40 transition"
                          title="Hapus item teknologi"
                          @click="removeTechRow(idx)"
                        >
                          <Trash2 class="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div class="flex items-center gap-3">
                      <input
                        v-model.number="row.level"
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        class="flex-1 accent-sky-400 cursor-pointer"
                      />
                      <div class="w-24 h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden shrink-0">
                        <div
                          :class="['h-full rounded-full bg-gradient-to-r', techForm.accent]"
                          :style="{ width: `${row.level}%` }"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>

          <!-- Sticky Footer Actions -->
          <div class="px-6 py-4 border-t border-slate-800/80 bg-[#050918]/90 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <span class="text-[11px] font-mono text-slate-400">
              Target simpan:
              <span :class="source === 'mockapi' || source === 'empty-remote' ? 'text-emerald-300' : 'text-amber-300'">
                {{ source === 'mockapi' || source === 'empty-remote' ? 'MockAPI.io (Cloud)' : 'Penyimpanan Lokal' }}
              </span>
            </span>

            <div class="flex items-center gap-2.5">
              <button
                type="button"
                :disabled="saving"
                class="px-4 py-2.5 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white disabled:opacity-50 transition"
                @click="$emit('close')"
              >
                Batal
              </button>
              <button
                type="submit"
                form="cms-item-form"
                :disabled="saving || isProcessingImage || isProcessingPdf"
                class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:brightness-110 disabled:opacity-60 text-xs font-bold text-white flex items-center gap-2 shadow-lg shadow-blue-600/25 transition"
              >
                <Loader2 v-if="saving || isProcessingImage || isProcessingPdf" class="w-4 h-4 animate-spin" />
                <Save v-else class="w-4 h-4" />
                <span>{{ saving ? 'Menyimpan...' : isProcessingImage ? 'Memproses Gambar...' : isProcessingPdf ? 'Memproses PDF...' : isEditMode ? 'Simpan Perubahan' : 'Publikasikan' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { reactive, ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import {
  X,
  Save,
  Loader2,
  AlertCircle,
  Plus,
  Trash2,
  ChevronDown,
  UploadCloud,
  Image as ImageIcon,
  FileText
} from 'lucide-vue-next'
import {
  PROJECT_IMAGE_MAP,
  CERTIFICATE_IMAGE_MAP,
  TECH_ACCENT_PRESETS
} from '@/data/portfolioSeed'
import { useTeamStore } from '@/stores/team'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'
import {
  MAX_INLINE_PDF_CHARS,
  MAX_TOTAL_MOCKAPI_BYTES,
  isSupportedPdfFile,
  isPdfDataUrl,
  isIndexedDbFileUrl,
  getPdfStorageKind,
  storePdfFile,
  renderPdfCoverImage,
  openPdfInNewTab
} from '@/utils/fileStorage'

const DEFAULT_PROJECT_CATEGORIES = [
  'Web App',
  'Microservice',
  'UI/UX Design',
  'Mobile App',
  'System Analysis'
]

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'project' // 'project' | 'certificate' | 'techstack'
  },
  initialItem: {
    type: Object,
    default: null
  },
  saving: {
    type: Boolean,
    default: false
  },
  source: {
    type: String,
    default: 'mockapi'
  }
})

const emit = defineEmits(['close', 'save'])

const teamStore = useTeamStore()
const { teamMembers } = storeToRefs(teamStore)

useBodyScrollLock(() => props.open)

const formScrollRef = ref(null)
const formError = ref('')
const projectFileInputRef = ref(null)
const certFileInputRef = ref(null)
const projectPdfInputRef = ref(null)
const certPdfInputRef = ref(null)
const isDraggingImage = ref(false)
const isDraggingPdf = ref(false)
const isProcessingImage = ref(false)
const isProcessingPdf = ref(false)
const projectImageMeta = ref('')
const certImageMeta = ref('')
const projectImageError = ref('')
const certImageError = ref('')
const projectPdfMeta = ref('')
const certPdfMeta = ref('')
const projectPdfError = ref('')
const certPdfError = ref('')
const projectPdfStorage = ref('none')
const certPdfStorage = ref('none')
const projectPdfUrlInput = ref('')
const certPdfUrlInput = ref('')

const projectForm = reactive({
  title: '',
  subtitle: '',
  category: 'Web App',
  highlight: '',
  description: '',
  techStackInput: '',
  contributors: ['01', '02', '03'],
  githubUrl: '',
  demoUrl: '',
  imageKey: '',
  imageData: '',
  fileUrl: '',
  fileName: ''
})

const projectCategoryOptions = computed(() => {
  const current = projectForm.category?.trim()
  if (current && !DEFAULT_PROJECT_CATEGORIES.includes(current)) {
    return [current, ...DEFAULT_PROJECT_CATEGORIES]
  }
  return DEFAULT_PROJECT_CATEGORIES
})

const certForm = reactive({
  title: '',
  category: '',
  issuer: '',
  recipientSlug: '',
  recipientName: '',
  recipientBadge: '01',
  recipientNim: '',
  year: String(new Date().getFullYear()),
  credentialCode: '',
  highlight: '',
  description: '',
  tagsInput: '',
  fileUrl: '',
  fileName: '',
  imageKey: '',
  imageData: ''
})

const techForm = reactive({
  title: '',
  subtitle: '',
  accent: TECH_ACCENT_PRESETS[0].value,
  items: [{ name: '', level: 85, members: '01 · 02 · 03' }]
})

const isEditMode = computed(() => Boolean(props.initialItem))

const typeBadge = computed(() => {
  if (props.type === 'certificate') return 'SERTIFIKAT'
  if (props.type === 'techstack') return 'TECH STACK'
  return 'PROJECT'
})

const modalTitle = computed(() => {
  if (props.type === 'certificate') {
    return isEditMode.value ? 'Edit Data Sertifikat' : 'Tambah Sertifikat Baru'
  }
  if (props.type === 'techstack') {
    return isEditMode.value ? 'Edit Grup Tech Stack' : 'Tambah Grup Tech Stack'
  }
  return isEditMode.value ? 'Edit Data Project' : 'Tambah Project Baru'
})

function splitCommaList(value) {
  return String(value || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function isExternalUrl(value) {
  const trimmed = String(value || '').trim()
  return trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')
}

const parsedProjectTechStack = computed(() => splitCommaList(projectForm.techStackInput))
const parsedCertTags = computed(() => splitCommaList(certForm.tagsInput))

const projectPreviewSrc = computed(() => {
  if (isExternalUrl(projectForm.imageData)) return projectForm.imageData.trim()
  if (projectForm.imageKey && PROJECT_IMAGE_MAP[projectForm.imageKey]) {
    return PROJECT_IMAGE_MAP[projectForm.imageKey]
  }
  return ''
})

const certPreviewSrc = computed(() => {
  if (isExternalUrl(certForm.imageData)) return certForm.imageData.trim()
  if (certForm.imageKey && CERTIFICATE_IMAGE_MAP[certForm.imageKey]) {
    return CERTIFICATE_IMAGE_MAP[certForm.imageKey]
  }
  return ''
})

const projectUploadMeta = computed(() => {
  if (projectImageMeta.value) return projectImageMeta.value
  if (projectPdfMeta.value) return projectPdfMeta.value
  return ''
})

const certUploadMeta = computed(() => {
  if (certImageMeta.value) return certImageMeta.value
  if (certPdfMeta.value) return certPdfMeta.value
  return ''
})

function clearProjectUpload() {
  clearProjectImage()
  clearProjectPdf()
}

function clearCertUpload() {
  clearCertImage()
  clearCertPdf()
}

function clearCertImage() {
  certForm.imageData = ''
  certForm.imageKey = ''
  certImageMeta.value = ''
  certImageError.value = ''
  if (certFileInputRef.value) {
    certFileInputRef.value.value = ''
  }
}

function clearProjectImage() {
  projectForm.imageData = ''
  projectForm.imageKey = ''
  projectImageMeta.value = ''
  projectImageError.value = ''
  if (projectFileInputRef.value) {
    projectFileInputRef.value.value = ''
  }
}

function clearProjectPdf() {
  projectForm.fileUrl = ''
  projectForm.fileName = ''
  projectPdfUrlInput.value = ''
  projectPdfMeta.value = ''
  projectPdfError.value = ''
  projectPdfStorage.value = 'none'
  if (projectPdfInputRef.value) {
    projectPdfInputRef.value.value = ''
  }
}

function clearCertPdf() {
  certForm.fileUrl = ''
  certForm.fileName = ''
  certPdfUrlInput.value = ''
  certPdfMeta.value = ''
  certPdfError.value = ''
  certPdfStorage.value = 'none'
  if (certPdfInputRef.value) {
    certPdfInputRef.value.value = ''
  }
}

function handleProjectPdfUrlInput() {
  const val = projectPdfUrlInput.value.trim()
  projectPdfError.value = ''
  projectForm.fileUrl = val
  projectForm.fileName = val ? val.split('/').pop()?.split('?')[0] || 'dokumen.pdf' : ''
  projectPdfStorage.value = val ? 'external-url' : 'none'
  projectPdfMeta.value = val ? 'Link PDF eksternal' : ''
}

function handleCertPdfUrlInput() {
  const val = certPdfUrlInput.value.trim()
  certPdfError.value = ''
  certForm.fileUrl = val
  certForm.fileName = val ? val.split('/').pop()?.split('?')[0] || 'sertifikat.pdf' : ''
  certPdfStorage.value = val ? 'external-url' : 'none'
  certPdfMeta.value = val ? 'Link PDF eksternal' : ''
}

async function previewPdfFile(fileUrl, fileName, kind) {
  const errRef = kind === 'project' ? projectPdfError : certPdfError
  errRef.value = ''
  const result = await openPdfInNewTab(fileUrl, fileName || 'dokumen.pdf')
  if (!result.ok) {
    errRef.value = result.error
  }
}

async function processProjectPdfFile(file) {
  if (!file) return
  formError.value = ''
  projectPdfError.value = ''
  projectImageError.value = ''
  isProcessingPdf.value = true

  try {
    // 1. Render halaman pertama PDF sebagai gambar cover (tersimpan ke MockAPI Cloud)
    let coverResult = null
    try {
      coverResult = await renderPdfCoverImage(file, {
        maxWidth: 900,
        maxHeight: 680,
        maxChars: 68000,
        background: '#ffffff'
      })
      projectForm.imageData = coverResult.dataUrl
      projectForm.imageKey = ''
      projectImageMeta.value = ''
    } catch {
      projectForm.imageData = ''
      projectForm.imageKey = ''
    }

    // 2. Simpan file PDF asli (inline di MockAPI jika kecil, atau IndexedDB browser bila besar)
    const usedByImage = projectForm.imageData ? projectForm.imageData.length : 0
    const availableForPdf = Math.min(
      MAX_INLINE_PDF_CHARS,
      Math.max(0, MAX_TOTAL_MOCKAPI_BYTES - usedByImage - 5000)
    )
    const saved = await storePdfFile(file, {
      preferCloud: props.source === 'mockapi' || props.source === 'empty-remote',
      availableChars: availableForPdf
    })
    projectForm.fileUrl = saved.fileUrl
    projectForm.fileName = saved.fileName
    projectPdfUrlInput.value = ''
    projectPdfStorage.value = saved.storage
    const pageInfo = coverResult?.pageCount ? ` • ${coverResult.pageCount} hal` : ''
    projectPdfMeta.value = `${file.name}${pageInfo}${coverResult ? ' • Cover OK' : ''}`
  } catch (err) {
    projectPdfError.value = err?.message || 'Gagal mengunggah file PDF.'
  } finally {
    isProcessingPdf.value = false
    if (projectPdfInputRef.value) {
      projectPdfInputRef.value.value = ''
    }
  }
}

async function processCertPdfFile(file) {
  if (!file) return
  formError.value = ''
  certPdfError.value = ''
  certImageError.value = ''
  isProcessingPdf.value = true

  try {
    // 1. Render halaman pertama PDF sebagai gambar cover (tersimpan ke MockAPI Cloud)
    let coverResult = null
    try {
      coverResult = await renderPdfCoverImage(file, {
        maxWidth: 900,
        maxHeight: 680,
        maxChars: 68000,
        background: '#ffffff'
      })
      certForm.imageData = coverResult.dataUrl
      certForm.imageKey = ''
      certImageMeta.value = ''
    } catch {
      certForm.imageData = ''
      certForm.imageKey = ''
    }

    // 2. Simpan file PDF asli (inline di MockAPI jika kecil, atau IndexedDB browser bila besar)
    const usedByImage = certForm.imageData ? certForm.imageData.length : 0
    const availableForPdf = Math.min(
      MAX_INLINE_PDF_CHARS,
      Math.max(0, MAX_TOTAL_MOCKAPI_BYTES - usedByImage - 5000)
    )
    const saved = await storePdfFile(file, {
      preferCloud: props.source === 'mockapi' || props.source === 'empty-remote',
      availableChars: availableForPdf
    })
    certForm.fileUrl = saved.fileUrl
    certForm.fileName = saved.fileName
    certPdfUrlInput.value = ''
    certPdfStorage.value = saved.storage
    const pageInfo = coverResult?.pageCount ? ` • ${coverResult.pageCount} hal` : ''
    certPdfMeta.value = `${file.name}${pageInfo}${coverResult ? ' • Cover OK' : ''}`
  } catch (err) {
    certPdfError.value = err?.message || 'Gagal mengunggah file PDF.'
  } finally {
    isProcessingPdf.value = false
    if (certPdfInputRef.value) {
      certPdfInputRef.value.value = ''
    }
  }
}

function handleProjectPdfChange(event) {
  const file = event.target?.files?.[0]
  processProjectPdfFile(file)
}

function handleProjectPdfDrop(event) {
  isDraggingPdf.value = false
  const file = event.dataTransfer?.files?.[0]
  processProjectPdfFile(file)
}

function handleCertPdfChange(event) {
  const file = event.target?.files?.[0]
  processCertPdfFile(file)
}

function handleCertPdfDrop(event) {
  isDraggingPdf.value = false
  const file = event.dataTransfer?.files?.[0]
  processCertPdfFile(file)
}

function isSupportedImageFile(file) {
  if (!file) return false
  if (file.type && file.type.startsWith('image/')) return true
  return /\.(jpe?g|png|webp|gif|bmp|jfif|avif|svg)$/i.test(file.name || '')
}

function showFormError(msg) {
  formError.value = msg
  formScrollRef.value?.scrollTo({ top: 0, behavior: 'smooth' })
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new window.Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('File gambar tidak dapat dibaca oleh browser.'))
    img.src = src
  })
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat.'))
    reader.readAsDataURL(file)
  })
}

async function compressImageFile(file, { maxChars = 82000, background = '#050918' } = {}) {
  let objectUrl = ''
  let sourceUrl = ''

  try {
    sourceUrl = await readFileAsDataUrl(file)
  } catch {
    objectUrl = URL.createObjectURL(file)
    sourceUrl = objectUrl
  }

  let img
  try {
    img = await loadImageElement(sourceUrl)
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl)
  }

  const maxW = 1000
  const maxH = 700
  let width = img.naturalWidth || img.width || 800
  let height = img.naturalHeight || img.height || 600

  const initialRatio = Math.min(1, maxW / width, maxH / height)
  width = Math.max(1, Math.round(width * initialRatio))
  height = Math.max(1, Math.round(height * initialRatio))

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Browser tidak mendukung kompresi gambar.')

  const qualities = [0.84, 0.74, 0.64, 0.54, 0.44, 0.34]
  let bestUrl = ''

  for (let pass = 0; pass < 5; pass++) {
    canvas.width = width
    canvas.height = height
    ctx.fillStyle = background
    ctx.fillRect(0, 0, width, height)
    ctx.drawImage(img, 0, 0, width, height)

    for (const q of qualities) {
      const candidate = canvas.toDataURL('image/jpeg', q)
      if (!candidate || candidate === 'data:,') continue
      bestUrl = candidate
      if (candidate.length <= maxChars) {
        return {
          dataUrl: candidate,
          sizeKb: Math.max(1, Math.round((candidate.length * 0.75) / 1024))
        }
      }
    }

    width = Math.max(240, Math.round(width * 0.75))
    height = Math.max(160, Math.round(height * 0.75))
  }

  if (!bestUrl || bestUrl === 'data:,') {
    throw new Error('Gagal mengonversi gambar. Coba gunakan file JPG atau PNG lain.')
  }

  return {
    dataUrl: bestUrl,
    sizeKb: Math.max(1, Math.round((bestUrl.length * 0.75) / 1024))
  }
}

async function processProjectImageFile(file) {
  if (!file) return
  formError.value = ''
  projectImageError.value = ''

  // Route PDF gracefully when selected/dropped in the unified uploader
  if (isSupportedPdfFile(file)) {
    projectForm.imageData = ''
    projectForm.imageKey = ''
    projectImageMeta.value = ''
    await processProjectPdfFile(file)
    if (projectFileInputRef.value) projectFileInputRef.value.value = ''
    return
  }

  if (!isSupportedImageFile(file)) {
    projectImageError.value = 'Format tidak didukung. Pilih gambar (JPG, PNG, WebP) atau file PDF.'
    return
  }
  if (file.size > 15 * 1024 * 1024) {
    projectImageError.value = 'Ukuran file terlalu besar. Maksimal 15 MB.'
    return
  }

  isProcessingImage.value = true
  try {
    // Switching from PDF back to a plain image clears any previous PDF attachment
    clearProjectPdf()
    const imageCap = Math.max(22000, Math.min(78000, MAX_TOTAL_MOCKAPI_BYTES - 5000))
    const result = await compressImageFile(file, { maxChars: imageCap, background: '#050918' })
    projectForm.imageData = result.dataUrl
    projectForm.imageKey = ''
    projectImageMeta.value = `${file.name} • ~${result.sizeKb} KB`
  } catch (err) {
    projectImageError.value = err?.message || 'Gagal memproses gambar. Coba pilih gambar lain.'
  } finally {
    isProcessingImage.value = false
    if (projectFileInputRef.value) {
      projectFileInputRef.value.value = ''
    }
  }
}

function handleProjectFileChange(event) {
  const file = event.target?.files?.[0]
  processProjectImageFile(file)
}

function handleProjectImageDrop(event) {
  isDraggingImage.value = false
  const file = event.dataTransfer?.files?.[0]
  processProjectImageFile(file)
}

async function processCertImageFile(file) {
  if (!file) return
  formError.value = ''
  certImageError.value = ''

  // Route PDF gracefully when selected/dropped in the unified uploader
  if (isSupportedPdfFile(file)) {
    certForm.imageData = ''
    certForm.imageKey = ''
    certImageMeta.value = ''
    await processCertPdfFile(file)
    if (certFileInputRef.value) certFileInputRef.value.value = ''
    return
  }

  if (!isSupportedImageFile(file)) {
    certImageError.value = 'Format tidak didukung. Pilih gambar (JPG, PNG, WebP) atau file PDF.'
    return
  }
  if (file.size > 15 * 1024 * 1024) {
    certImageError.value = 'Ukuran file terlalu besar. Maksimal 15 MB.'
    return
  }

  isProcessingImage.value = true
  try {
    // Switching from PDF back to a plain image clears any previous PDF attachment
    clearCertPdf()
    const imageCap = Math.max(22000, Math.min(78000, MAX_TOTAL_MOCKAPI_BYTES - 5000))
    const result = await compressImageFile(file, { maxChars: imageCap, background: '#ffffff' })
    certForm.imageData = result.dataUrl
    certForm.imageKey = ''
    certImageMeta.value = `${file.name} • ~${result.sizeKb} KB`
  } catch (err) {
    certImageError.value = err?.message || 'Gagal memproses gambar. Coba pilih gambar lain.'
  } finally {
    isProcessingImage.value = false
    if (certFileInputRef.value) {
      certFileInputRef.value.value = ''
    }
  }
}

function handleCertFileChange(event) {
  const file = event.target?.files?.[0]
  processCertImageFile(file)
}

function handleCertImageDrop(event) {
  isDraggingImage.value = false
  const file = event.dataTransfer?.files?.[0]
  processCertImageFile(file)
}

function populateForms() {
  formError.value = ''
  projectImageError.value = ''
  certImageError.value = ''
  projectPdfError.value = ''
  certPdfError.value = ''
  isDraggingImage.value = false
  isDraggingPdf.value = false
  isProcessingImage.value = false
  isProcessingPdf.value = false
  projectImageMeta.value = ''
  certImageMeta.value = ''
  projectPdfMeta.value = ''
  certPdfMeta.value = ''
  projectPdfStorage.value = 'none'
  certPdfStorage.value = 'none'
  projectPdfUrlInput.value = ''
  certPdfUrlInput.value = ''
  if (formScrollRef.value) {
    formScrollRef.value.scrollTop = 0
  }
  const item = props.initialItem

  if (props.type === 'project') {
    projectForm.title = item?.title || ''
    projectForm.subtitle = item?.subtitle || ''
    projectForm.category = item?.category || 'Web App'
    projectForm.highlight = item?.highlight || ''
    projectForm.description = item?.description || ''
    projectForm.techStackInput = Array.isArray(item?.techStack) ? item.techStack.join(', ') : ''
    projectForm.contributors = Array.isArray(item?.contributors) && item.contributors.length
      ? [...item.contributors]
      : ['01', '02', '03']
    projectForm.githubUrl = item?.githubUrl || ''
    projectForm.demoUrl = item?.demoUrl || ''
    projectForm.imageKey = item?.imageKey && PROJECT_IMAGE_MAP[item.imageKey] ? item.imageKey : ''
    projectForm.imageData = isExternalUrl(item?.image) ? item.image : ''
    projectForm.fileUrl = item?.fileUrl || ''
    projectForm.fileName = item?.fileName || ''
    if (projectForm.imageData) {
      projectImageMeta.value = 'Gambar tersimpan'
    } else if (projectForm.imageKey) {
      projectImageMeta.value = 'Gambar saat ini'
    }
    if (projectForm.fileUrl) {
      projectPdfStorage.value = getPdfStorageKind(projectForm.fileUrl)
      if (isPdfDataUrl(projectForm.fileUrl)) {
        projectPdfMeta.value = 'Tersimpan di MockAPI Cloud'
      } else if (isIndexedDbFileUrl(projectForm.fileUrl)) {
        projectPdfMeta.value = 'Tersimpan di Browser Lokal'
      } else {
        projectPdfUrlInput.value = projectForm.fileUrl
        projectPdfMeta.value = 'Link PDF eksternal'
      }
    }
  } else if (props.type === 'certificate') {
    certForm.title = item?.title || ''
    certForm.category = item?.category || ''
    certForm.issuer = item?.issuer || ''
    certForm.recipientSlug = item?.recipientSlug || ''
    certForm.recipientName = item?.recipientName || ''
    certForm.recipientBadge = item?.recipientBadge || '01'
    certForm.recipientNim = item?.recipientNim || ''
    certForm.year = item?.year
      ? String(item.year).replace(/\D/g, '').slice(0, 4)
      : String(new Date().getFullYear())
    certForm.credentialCode = item?.credentialCode || ''
    certForm.highlight = item?.highlight || ''
    certForm.description = item?.description || ''
    certForm.tagsInput = Array.isArray(item?.tags) ? item.tags.join(', ') : ''
    certForm.fileUrl = item?.fileUrl || ''
    certForm.fileName = item?.fileName || ''
    certForm.imageKey = item?.imageKey && CERTIFICATE_IMAGE_MAP[item.imageKey] ? item.imageKey : ''
    certForm.imageData = isExternalUrl(item?.image) ? item.image : ''
    if (certForm.imageData) {
      certImageMeta.value = 'Gambar tersimpan'
    } else if (certForm.imageKey) {
      certImageMeta.value = 'Gambar saat ini'
    }
    if (certForm.fileUrl) {
      certPdfStorage.value = getPdfStorageKind(certForm.fileUrl)
      if (isPdfDataUrl(certForm.fileUrl)) {
        certPdfMeta.value = 'Tersimpan di MockAPI Cloud'
      } else if (isIndexedDbFileUrl(certForm.fileUrl)) {
        certPdfMeta.value = 'Tersimpan di Browser Lokal'
      } else {
        certPdfUrlInput.value = certForm.fileUrl
        certPdfMeta.value = 'Link PDF eksternal'
      }
    }
  } else {
    techForm.title = item?.title || ''
    techForm.subtitle = item?.subtitle || ''
    techForm.accent = item?.accent || TECH_ACCENT_PRESETS[0].value
    techForm.items =
      Array.isArray(item?.items) && item.items.length
        ? item.items.map((tech) => ({
            name: tech.name || '',
            level: Number(tech.level ?? 85),
            members: tech.members || '01 · 02 · 03'
          }))
        : [{ name: '', level: 85, members: '01 · 02 · 03' }]
  }
}

watch(
  () => [props.open, props.type, props.initialItem],
  ([isOpen]) => {
    if (isOpen) populateForms()
  }
)

function toggleContributor(badge) {
  if (projectForm.contributors.includes(badge)) {
    projectForm.contributors = projectForm.contributors.filter((b) => b !== badge)
  } else {
    projectForm.contributors = [...projectForm.contributors, badge].sort()
  }
}

function handleYearKeydown(event) {
  const allowedKeys = [
    'Backspace',
    'Delete',
    'Tab',
    'Enter',
    'Escape',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End'
  ]
  if (allowedKeys.includes(event.key) || event.ctrlKey || event.metaKey) return
  if (!/^[0-9]$/.test(event.key)) {
    event.preventDefault()
  }
}

function handleYearInput(event) {
  const digitsOnly = String(event.target?.value || '').replace(/\D/g, '').slice(0, 4)
  certForm.year = digitsOnly
  if (event.target && event.target.value !== digitsOnly) {
    event.target.value = digitsOnly
  }
}

function applyTeamMemberPreset() {
  const member = teamMembers.value.find((m) => m.slug === certForm.recipientSlug)
  if (!member) return
  certForm.recipientName = member.name
  certForm.recipientBadge = member.badge
  certForm.recipientNim = member.nim
}

function addTechRow() {
  techForm.items.push({ name: '', level: 80, members: '01 · 02 · 03' })
}

function removeTechRow(index) {
  if (techForm.items.length <= 1) return
  techForm.items.splice(index, 1)
}

function handleSubmit() {
  formError.value = ''

  if (props.type === 'project') {
    if (!projectForm.title.trim()) {
      showFormError('Judul proyek wajib diisi.')
      return
    }
    if (!projectForm.category.trim()) {
      showFormError('Kategori proyek wajib diisi.')
      return
    }
    if (!projectForm.subtitle.trim()) {
      showFormError('Subjudul atau tagline proyek wajib diisi.')
      return
    }
    if (!projectForm.description.trim()) {
      showFormError('Deskripsi proyek wajib diisi.')
      return
    }
    if (!projectForm.contributors.length) {
      showFormError('Pilih minimal 1 kontributor tim.')
      return
    }

    if (isProcessingImage.value || isProcessingPdf.value) {
      showFormError('Tunggu proses upload file selesai terlebih dahulu.')
      return
    }

    emit('save', {
      title: projectForm.title.trim(),
      subtitle: projectForm.subtitle.trim(),
      category: projectForm.category.trim(),
      highlight: projectForm.highlight.trim() || 'Proyek Tim TRIVÉA',
      description: projectForm.description.trim(),
      techStack: parsedProjectTechStack.value,
      contributors: [...projectForm.contributors].sort(),
      githubUrl: projectForm.githubUrl.trim(),
      demoUrl: projectForm.demoUrl.trim(),
      imageKey: projectForm.imageData ? '' : projectForm.imageKey || '',
      mockupType: projectForm.imageData ? 'custom' : projectForm.imageKey || 'custom',
      image: projectForm.imageData || '',
      fileUrl: projectForm.fileUrl.trim(),
      fileName: projectForm.fileName.trim()
    })
    return
  }

  if (props.type === 'certificate') {
    if (!certForm.title.trim()) {
      showFormError('Judul sertifikat wajib diisi.')
      return
    }
    if (!certForm.category.trim()) {
      showFormError('Kategori sertifikat wajib diisi.')
      return
    }
    if (!certForm.issuer.trim()) {
      showFormError('Penerbit atau lembaga sertifikat wajib diisi.')
      return
    }
    if (!certForm.recipientName.trim()) {
      showFormError('Nama penerima sertifikat wajib diisi.')
      return
    }
    const cleanYear = certForm.year.replace(/\D/g, '').slice(0, 4)
    if (!cleanYear) {
      showFormError('Tahun penerbitan wajib diisi.')
      return
    }
    if (!/^\d{4}$/.test(cleanYear)) {
      showFormError('Tahun penerbitan harus berupa 4 digit angka (contoh: 2026).')
      return
    }

    if (isProcessingImage.value || isProcessingPdf.value) {
      showFormError('Tunggu proses upload file selesai terlebih dahulu.')
      return
    }

    emit('save', {
      title: certForm.title.trim(),
      category: certForm.category.trim(),
      issuer: certForm.issuer.trim(),
      recipientSlug: certForm.recipientSlug || '',
      recipientName: certForm.recipientName.trim(),
      recipientBadge: certForm.recipientBadge.trim() || '01',
      recipientNim: certForm.recipientNim.trim(),
      year: cleanYear,
      credentialCode: certForm.credentialCode.trim() || '-',
      highlight: certForm.highlight.trim() || 'Terverifikasi',
      description: certForm.description.trim(),
      tags: parsedCertTags.value,
      fileUrl: certForm.fileUrl.trim(),
      fileName: certForm.fileName.trim(),
      imageKey: certForm.imageData ? '' : certForm.imageKey || '',
      image: certForm.imageData || ''
    })
    return
  }

  // Tech Stack validation
  if (!techForm.title.trim()) {
    showFormError('Judul grup Tech Stack wajib diisi.')
    return
  }

  const cleanedItems = techForm.items
    .map((row) => ({
      name: String(row.name || '').trim(),
      level: Math.max(0, Math.min(100, Number(row.level ?? 80))),
      members: String(row.members || '').trim() || '01 · 02 · 03'
    }))
    .filter((row) => row.name)

  if (!cleanedItems.length) {
    showFormError('Minimal harus ada 1 item teknologi dengan nama yang valid.')
    return
  }

  emit('save', {
    title: techForm.title.trim(),
    subtitle: techForm.subtitle.trim(),
    accent: techForm.accent,
    items: cleanedItems
  })
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.open && !props.saving) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>
