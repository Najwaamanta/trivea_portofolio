<template>
  <section
    id="contact"
    class="relative py-20 sm:py-28 px-4 sm:px-8 border-t border-slate-900/80 hero-studio-backdrop overflow-hidden"
  >
    <!-- Ambient Cosmic Glows -->
    <div class="pointer-events-none absolute -top-36 left-1/4 w-96 h-96 rounded-full bg-blue-600/12 blur-[130px] z-0"></div>
    <div class="pointer-events-none absolute -bottom-36 right-1/4 w-96 h-96 rounded-full bg-pink-600/12 blur-[130px] z-0"></div>

    <div class="relative z-10 max-w-6xl mx-auto space-y-12">
      <!-- Centered Section Header -->
      <div class="text-center max-w-2xl mx-auto space-y-3.5">
        <h2 class="font-display font-black text-3xl sm:text-5xl lg:text-[52px] tracking-tight leading-tight text-white">
          Mari Memulai
          <span class="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
            Misi
          </span>
          <span class="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Bersama
          </span>
        </h2>

        <p class="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl mx-auto">
          Punya ide produk digital, proyek freelance, atau tawaran kolaborasi? Kirimkan pesan Anda kepada Tim Trivéa, kami akan merespons dalam 1x24 jam.
        </p>
      </div>

      <!-- 2-Column Main Content -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <!-- LEFT COLUMN: Informasi Trivéa -->
        <div class="lg:col-span-5 flex flex-col">
          <div class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-6 sm:p-8 shadow-2xl space-y-6">
            <!-- Header Row: MapPin Icon + Informasi Trivéa -->
            <div class="space-y-3">
              <div class="flex items-center gap-3.5">
                <div class="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.15)] shrink-0">
                  <MapPin class="w-5 h-5" />
                </div>
                <h3 class="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                  Informasi Trivéa
                </h3>
              </div>
              <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Tim kami berbasis di Indonesia dan terbuka untuk kerja remote secara global maupun proyek kolaboratif on-site.
              </p>
            </div>

            <!-- 3 Info Boxes -->
            <div class="space-y-3.5 pt-1">
              <!-- Lokasi Utama -->
              <div class="p-4 rounded-xl bg-[#0b1126] border border-slate-800/90 flex items-start gap-3.5">
                <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                  <MapPin class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <div class="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                    LOKASI UTAMA
                  </div>
                  <div class="text-xs sm:text-sm font-semibold text-white mt-0.5">
                    Jakarta, Indonesia.
                  </div>
                </div>
              </div>

              <!-- Waktu Respons -->
              <div class="p-4 rounded-xl bg-[#0b1126] border border-slate-800/90 flex items-start gap-3.5">
                <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                  <Clock class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <div class="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                    WAKTU RESPONS
                  </div>
                  <div class="text-xs sm:text-sm font-semibold text-white mt-0.5 leading-snug">
                    Kurang dari 24 jam<br />
                    <span class="text-slate-300 font-normal">(Hari Kerja).</span>
                  </div>
                </div>
              </div>

              <!-- Email Resmi -->
              <div class="p-4 rounded-xl bg-[#0b1126] border border-slate-800/90 flex items-start gap-3.5">
                <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                  <Mail class="w-4 h-4" />
                </div>
                <div class="min-w-0 flex-1">
                  <div class="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 mb-1.5">
                    EMAIL RESMI
                  </div>
                  <div class="space-y-1.5">
                    <div
                      v-for="recipient in TEAM_RECIPIENTS"
                      :key="recipient.id"
                      class="flex items-center justify-between gap-2"
                    >
                      <a
                        :href="getDirectGmailLink(recipient)"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-xs sm:text-sm font-semibold text-white hover:text-sky-300 transition truncate"
                        :title="`Kirim email ke ${recipient.name} melalui Gmail`"
                      >
                        {{ recipient.email }}
                      </a>
                      <button
                        type="button"
                        class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-400 hover:text-sky-300 shrink-0 transition"
                        :title="`Salin ${recipient.email}`"
                        @click="copyEmailAddress(recipient.email)"
                      >
                        <Check v-if="copiedEmail === recipient.email" class="w-3 h-3 text-emerald-400" />
                        <Copy v-else class="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Subtle Caption -->
          <div class="mt-5 px-2 text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500">
            DARI INDONESIA, UNTUK SEMESTA DIGITAL.
          </div>
        </div>

        <!-- RIGHT COLUMN: Kirim Pesan ke Tim Form + MockAPI Message History -->
        <div class="lg:col-span-7 space-y-6">
          <form
            novalidate
            class="relative rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-6 sm:p-8 shadow-2xl space-y-5"
            @submit.prevent="handleSubmitMessage"
          >
            <!-- Cleanly Clipped Top Gradient Accent Line -->
            <div class="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden">
              <div class="h-[2.5px] w-full bg-gradient-to-r from-sky-400 via-indigo-500 to-pink-500"></div>
            </div>

            <!-- Form Header -->
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pt-1">
              <div>
                <h3 class="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                  Kirim Pesan ke Tim
                </h3>
                <p class="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                  Pesan akan disimpan ke layanan MockAPI dan dapat dilanjutkan langsung melalui Gmail.
                </p>
              </div>
              <span class="self-start inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-slate-400 whitespace-nowrap shrink-0">
                <span class="text-pink-400 font-bold">*</span> Wajib diisi
              </span>
            </div>

            <!-- Row 1: Nama Lengkap & Dropdown Tujuan Email Tim -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <!-- Nama Lengkap -->
              <div>
                <label for="contact-name" class="block text-xs font-medium text-slate-300 mb-2">
                  Nama Lengkap <span class="text-pink-400">*</span>
                </label>
                <div class="relative group">
                  <User
                    :class="[
                      'w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors',
                      errors.name ? 'text-rose-400' : 'text-slate-500 group-focus-within:text-sky-400'
                    ]"
                  />
                  <input
                    id="contact-name"
                    ref="nameInputRef"
                    v-model="form.name"
                    type="text"
                    required
                    :aria-invalid="Boolean(errors.name)"
                    placeholder="Nama lengkap Anda"
                    :class="[
                      'w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#0b1126] border focus:outline-none focus:ring-1 text-xs sm:text-sm text-white placeholder:text-slate-500 transition',
                      errors.name
                        ? 'border-rose-500/75 ring-1 ring-rose-500/30 focus:border-rose-400 focus:ring-rose-400/40'
                        : 'border-slate-800/90 hover:border-slate-700 focus:border-sky-400/70 focus:ring-sky-400/40'
                    ]"
                    @input="errors.name = ''"
                  />
                </div>
                <p v-if="errors.name" class="mt-1.5 flex items-center gap-1.5 text-[11px] text-rose-400">
                  <AlertCircle class="w-3.5 h-3.5 shrink-0" />
                  <span>{{ errors.name }}</span>
                </p>
              </div>

              <!-- Dropdown Multi-Pilih Tujuan Email Tim (1, 2, atau 3 Orang) -->
              <div ref="dropdownRef" class="relative">
                <label class="block text-xs font-medium text-slate-300 mb-2">
                  Tujuan Email Tim <span class="text-pink-400">*</span>
                </label>

                <button
                  type="button"
                  :aria-expanded="isDropdownOpen"
                  :aria-invalid="Boolean(errors.recipients)"
                  :class="[
                    'w-full h-[46px] pl-10 pr-10 rounded-xl bg-[#0b1126] border text-left text-xs sm:text-sm transition relative flex items-center justify-between',
                    isDropdownOpen
                      ? 'border-sky-400/70 ring-1 ring-sky-400/40'
                      : errors.recipients
                        ? 'border-rose-500/75 ring-1 ring-rose-500/30'
                        : 'border-slate-800/90 hover:border-slate-700'
                  ]"
                  @click="isDropdownOpen = !isDropdownOpen"
                >
                  <Users
                    :class="[
                      'w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors',
                      errors.recipients
                        ? 'text-rose-400'
                        : isDropdownOpen
                          ? 'text-sky-400'
                          : 'text-slate-500'
                    ]"
                  />
                  <span :class="selectedRecipients.length ? 'text-white font-medium truncate' : 'text-slate-500 truncate'">
                    {{ recipientDropdownLabel }}
                  </span>
                  <ChevronDown
                    :class="[
                      'w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 transition-transform duration-200',
                      isDropdownOpen ? 'rotate-180 text-sky-400' : ''
                    ]"
                  />
                </button>

                <!-- Dropdown Panel -->
                <Transition
                  enter-active-class="transition duration-150 ease-out"
                  enter-from-class="opacity-0 -translate-y-1"
                  enter-to-class="opacity-100 translate-y-0"
                  leave-active-class="transition duration-120 ease-in"
                  leave-from-class="opacity-100 translate-y-0"
                  leave-to-class="opacity-0 -translate-y-1"
                >
                  <div
                    v-if="isDropdownOpen"
                    class="absolute right-0 left-0 sm:left-auto sm:min-w-[330px] mt-2 z-40 rounded-xl bg-[#090f24] border border-slate-700/90 shadow-[0_18px_45px_rgba(0,0,0,0.9)] p-2 space-y-1"
                  >
                    <div class="flex items-center justify-between px-2.5 py-1.5 border-b border-slate-800/90">
                      <span class="text-[10.5px] font-mono uppercase tracking-wider text-slate-400">
                        Pilih 1, 2, atau 3 Penerima
                      </span>
                      <button
                        type="button"
                        class="text-[11px] font-mono text-sky-300 hover:text-pink-300 transition"
                        @click="toggleSelectAll"
                      >
                        {{ isAllSelected ? 'Hapus Semua' : 'Pilih Semua (3)' }}
                      </button>
                    </div>

                    <button
                      v-for="recipient in TEAM_RECIPIENTS"
                      :key="recipient.id"
                      type="button"
                      :aria-pressed="isSelected(recipient.id)"
                      :class="[
                        'w-full px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-left transition',
                        isSelected(recipient.id)
                          ? 'bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-pink-600/20 border border-sky-400/40'
                          : 'border border-transparent hover:bg-slate-800/60'
                      ]"
                      @click="toggleRecipient(recipient.id)"
                    >
                      <div class="flex items-center gap-3 min-w-0">
                        <span
                          :class="[
                            'w-4 h-4 rounded flex items-center justify-center border shrink-0 transition',
                            isSelected(recipient.id)
                              ? 'bg-gradient-to-r from-sky-400 to-pink-500 border-transparent text-white'
                              : 'border-slate-600 bg-slate-900'
                          ]"
                        >
                          <Check v-if="isSelected(recipient.id)" class="w-3 h-3 stroke-[3]" />
                        </span>
                        <div class="min-w-0">
                          <div class="text-xs font-semibold text-white truncate">
                            {{ recipient.name }}
                          </div>
                          <div class="text-[11px] font-mono text-slate-400 truncate">
                            {{ recipient.email }}
                          </div>
                        </div>
                      </div>
                      <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-sky-300 shrink-0">
                        {{ recipient.badge }}
                      </span>
                    </button>
                  </div>
                </Transition>

                <p v-if="errors.recipients" class="mt-1.5 flex items-center gap-1.5 text-[11px] text-rose-400">
                  <AlertCircle class="w-3.5 h-3.5 shrink-0" />
                  <span>{{ errors.recipients }}</span>
                </p>
              </div>
            </div>

            <!-- Selected Recipient Email Chips -->
            <div v-if="selectedRecipients.length" class="flex flex-wrap items-center gap-2 -mt-1">
              <span
                v-for="recipient in selectedRecipients"
                :key="`chip-${recipient.id}`"
                class="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full bg-blue-500/10 border border-sky-400/30 text-[11px] font-mono text-sky-200"
              >
                <Mail class="w-3 h-3 text-sky-400 shrink-0" />
                <span>{{ recipient.email }}</span>
                <button
                  type="button"
                  :aria-label="`Hapus ${recipient.name}`"
                  class="w-4 h-4 rounded-full hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition"
                  @click="toggleRecipient(recipient.id)"
                >
                  <X class="w-3 h-3" />
                </button>
              </span>
            </div>

            <!-- Row 2: Topik / Kebutuhan (Input Manual) -->
            <div>
              <label for="contact-subject" class="block text-xs font-medium text-slate-300 mb-2">
                Topik / Kebutuhan <span class="text-pink-400">*</span>
              </label>
              <div class="relative group">
                <MessageSquare
                  :class="[
                    'w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors',
                    errors.subject ? 'text-rose-400' : 'text-slate-500 group-focus-within:text-sky-400'
                  ]"
                />
                <input
                  id="contact-subject"
                  ref="subjectInputRef"
                  v-model="form.subject"
                  type="text"
                  required
                  :aria-invalid="Boolean(errors.subject)"
                  placeholder="Contoh: Pembuatan Web, UI/UX Design, atau Kolaborasi..."
                  :class="[
                    'w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#0b1126] border focus:outline-none focus:ring-1 text-xs sm:text-sm text-white placeholder:text-slate-500 transition',
                    errors.subject
                      ? 'border-rose-500/75 ring-1 ring-rose-500/30 focus:border-rose-400 focus:ring-rose-400/40'
                      : 'border-slate-800/90 hover:border-slate-700 focus:border-sky-400/70 focus:ring-sky-400/40'
                  ]"
                  @input="errors.subject = ''"
                />
              </div>
              <p v-if="errors.subject" class="mt-1.5 flex items-center gap-1.5 text-[11px] text-rose-400">
                <AlertCircle class="w-3.5 h-3.5 shrink-0" />
                <span>{{ errors.subject }}</span>
              </p>
            </div>

            <!-- Row 3: Detail Pesan -->
            <div>
              <label for="contact-message" class="block text-xs font-medium text-slate-300 mb-2">
                Detail Pesan <span class="text-pink-400">*</span>
              </label>
              <div class="relative group">
                <MessageSquare
                  :class="[
                    'w-4 h-4 absolute left-3.5 top-3.5 pointer-events-none transition-colors',
                    errors.message ? 'text-rose-400' : 'text-slate-500 group-focus-within:text-sky-400'
                  ]"
                />
                <textarea
                  id="contact-message"
                  ref="messageInputRef"
                  v-model="form.message"
                  rows="4"
                  required
                  :aria-invalid="Boolean(errors.message)"
                  placeholder="Ceritakan ide, tujuan, dan kebutuhan proyek Anda..."
                  :class="[
                    'w-full pl-10 pr-4 py-3 rounded-xl bg-[#0b1126] border focus:outline-none focus:ring-1 text-xs sm:text-sm text-white placeholder:text-slate-500 transition resize-none leading-relaxed',
                    errors.message
                      ? 'border-rose-500/75 ring-1 ring-rose-500/30 focus:border-rose-400 focus:ring-rose-400/40'
                      : 'border-slate-800/90 hover:border-slate-700 focus:border-sky-400/70 focus:ring-sky-400/40'
                  ]"
                  @input="errors.message = ''"
                ></textarea>
              </div>
              <p v-if="errors.message" class="mt-1.5 flex items-center gap-1.5 text-[11px] text-rose-400">
                <AlertCircle class="w-3.5 h-3.5 shrink-0" />
                <span>{{ errors.message }}</span>
              </p>
            </div>

            <!-- Submit Button, Error Feedback, & Sent Confirmation -->
            <div class="pt-2 space-y-3.5">
              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:brightness-110 active:scale-[0.99] disabled:opacity-65 text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 hover:shadow-[0_0_28px_rgba(236,72,153,0.4)] transition-all duration-300"
              >
                <Loader2 v-if="isSubmitting" class="w-4 h-4 animate-spin" />
                <Send v-else class="w-4 h-4" />
                <span>
                  {{
                    isSubmitting
                      ? 'Mengirim Pesan ke MockAPI...'
                      : selectedRecipientIds.length > 0
                        ? `Kirim Pesan (${selectedRecipientIds.length} Penerima)`
                        : 'Kirim Pesan'
                  }}
                </span>
              </button>

              <!-- Submit Error Banner (NFR-06) -->
              <div
                v-if="submitError"
                class="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div class="flex items-start gap-2 min-w-0">
                  <AlertCircle class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div class="space-y-0.5">
                    <div class="font-semibold text-rose-100">Gagal mengirim pesan ke MockAPI</div>
                    <div class="text-[11px] text-rose-200/85">{{ submitError }}</div>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    class="px-3 py-1.5 rounded-lg bg-rose-500/25 hover:bg-rose-500/35 border border-rose-400/40 text-white font-semibold transition"
                    @click="handleSubmitMessage"
                  >
                    Coba Lagi
                  </button>
                  <a
                    v-if="fallbackGmailUrl"
                    :href="fallbackGmailUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 font-semibold transition"
                  >
                    Via Gmail ↗
                  </a>
                </div>
              </div>

              <!-- Success Confirmation Banner + Optional Gmail Follow-up -->
              <div
                v-if="lastSentInfo"
                class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div class="space-y-0.5 min-w-0">
                  <div class="font-semibold text-emerald-100 flex items-center gap-1.5">
                    <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      {{
                        lastSentInfo.source === 'mockapi'
                          ? `Tersimpan di MockAPI (#${lastSentInfo.id}) untuk ${lastSentInfo.recipients}.`
                          : `Tersimpan lokal untuk ${lastSentInfo.recipients} (hubungkan MockAPI untuk simpan cloud).`
                      }}
                    </span>
                  </div>
                  <div class="text-[11px] text-emerald-300/80 truncate pl-5">
                    Topik: {{ lastSentInfo.subject }}
                  </div>
                </div>
                <a
                  :href="lastSentInfo.composeUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3.5 py-2 rounded-lg bg-emerald-500/25 hover:bg-emerald-500/35 border border-emerald-400/50 text-white font-semibold whitespace-nowrap transition shrink-0 text-center"
                >
                  Lanjut Kirim via Gmail ↗
                </a>
              </div>

              <p class="text-[11px] text-slate-500 text-center pt-1">
                Data Anda aman. Mari bangun sesuatu yang luar biasa.
              </p>
            </div>
          </form>

          <!-- Saved Messages History Card (GET /contacts from MockAPI) -->
          <div class="rounded-2xl bg-[#070b1d]/95 border border-slate-800/90 p-5 sm:p-6 shadow-xl space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
                  <Database class="w-4 h-4" />
                </div>
                <div>
                  <h4 class="font-display font-bold text-sm text-white">
                    Riwayat Pesan Tersimpan ({{ messages.length }})
                  </h4>
                  <div class="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-400">
                    <span
                      :class="[
                        'w-1.5 h-1.5 rounded-full',
                        contactDataSource === 'mockapi' ? 'bg-emerald-400' : 'bg-amber-400'
                      ]"
                    ></span>
                    <span>
                      {{
                        contactDataSource === 'mockapi'
                          ? 'Tersinkron dengan MockAPI.io (/contacts)'
                          : 'Mode Cadangan Lokal — Setup MockAPI untuk simpan ke server'
                      }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  :disabled="isLoadingMessages"
                  class="px-2.5 py-1.5 rounded-lg bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1.5 disabled:opacity-50 transition"
                  title="Muat ulang pesan dari MockAPI"
                  @click="contactStore.fetchMessages()"
                >
                  <RefreshCw :class="['w-3 h-3 text-sky-400', isLoadingMessages ? 'animate-spin' : '']" />
                  <span>Sync</span>
                </button>
                <button
                  type="button"
                  class="px-2.5 py-1.5 rounded-lg bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-[11px] font-mono text-pink-300 hover:text-white transition"
                  @click="isConfigModalOpen = true"
                >
                  Setup MockAPI
                </button>
              </div>
            </div>

            <!-- Fetch Error Notice -->
            <div
              v-if="fetchError"
              class="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-[11px] text-amber-200 flex items-center gap-2"
            >
              <AlertCircle class="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{{ fetchError }}</span>
            </div>

            <!-- Loading state -->
            <div v-if="isLoadingMessages" class="space-y-2.5 animate-pulse">
              <div class="h-16 rounded-xl bg-slate-800/60"></div>
              <div class="h-16 rounded-xl bg-slate-800/50"></div>
            </div>

            <!-- Messages list -->
            <div v-else-if="messages.length" class="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              <div
                v-for="msg in messages"
                :key="msg.id"
                class="p-3.5 rounded-xl bg-[#0b1126] border border-slate-800/90 hover:border-slate-700 transition space-y-1.5"
              >
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-xs font-bold text-white">{{ msg.name }}</span>
                      <span class="px-2 py-0.5 rounded bg-blue-500/15 border border-sky-400/25 text-[10px] font-mono text-sky-300">
                        {{ msg.subject }}
                      </span>
                    </div>
                    <div class="text-[10px] font-mono text-slate-500 mt-0.5">
                      Kepada: {{ msg.recipients?.length ? msg.recipients.join(', ') : 'Tim TRIVÉA' }}
                      • {{ formatMessageTime(msg.createdAt) }}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/40 text-slate-500 hover:text-rose-300 flex items-center justify-center shrink-0 transition"
                    title="Hapus pesan"
                    @click="contactStore.deleteMessage(msg.id)"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </div>
                <p class="text-xs text-slate-300 leading-relaxed">{{ msg.message }}</p>
              </div>
            </div>

            <!-- Empty state -->
            <div
              v-else
              class="p-5 rounded-xl bg-[#0b1126]/60 border border-dashed border-slate-800 text-center text-xs text-slate-400"
            >
              Belum ada pesan tersimpan. Kirim pesan pertama melalui formulir di atas untuk menguji integrasi MockAPI.
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Shared MockAPI Configuration Modal -->
    <MockApiConfigModal
      :open="isConfigModalOpen"
      @close="isConfigModalOpen = false"
    />
  </section>
</template>

<script setup>
import { reactive, ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import {
  MapPin,
  Clock,
  Mail,
  User,
  Users,
  MessageSquare,
  Send,
  ChevronDown,
  Copy,
  Check,
  X,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Database,
  RefreshCw,
  Trash2
} from 'lucide-vue-next'
import {
  TEAM_RECIPIENTS,
  buildGmailComposeUrl
} from '@/composables/useGmailCompose'
import { useContactStore } from '@/stores/contact'
import MockApiConfigModal from '@/components/ui/MockApiConfigModal.vue'

const contactStore = useContactStore()
const {
  selectedRecipientIds,
  isAllSelected,
  selectedRecipients,
  messages,
  isLoadingMessages,
  isSubmitting,
  fetchError,
  submitError,
  contactDataSource
} = storeToRefs(contactStore)

const form = reactive({
  name: '',
  subject: '',
  message: ''
})

const errors = reactive({
  name: '',
  recipients: '',
  subject: '',
  message: ''
})

const nameInputRef = ref(null)
const subjectInputRef = ref(null)
const messageInputRef = ref(null)
const isDropdownOpen = ref(false)
const isConfigModalOpen = ref(false)
const dropdownRef = ref(null)
const lastSentInfo = ref(null)
const fallbackGmailUrl = ref('')
const copiedEmail = ref('')

const recipientDropdownLabel = computed(() => {
  const list = selectedRecipients.value
  if (!list.length) return 'Pilih tujuan email tim...'
  if (list.length === TEAM_RECIPIENTS.length) {
    return 'Semua Anggota Tim (3)'
  }
  if (list.length === 1) {
    return list[0].name
  }
  return `${list.map((r) => r.shortName).join(' & ')} (${list.length})`
})

function isSelected(id) {
  return contactStore.isSelected(id)
}

function toggleRecipient(id) {
  errors.recipients = ''
  contactStore.toggleRecipient(id)
}

function toggleSelectAll() {
  errors.recipients = ''
  contactStore.toggleSelectAll()
}

function handleClickOutside(e) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    isDropdownOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && isDropdownOpen.value) {
    isDropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('keydown', handleKeydown)
  contactStore.fetchMessages()
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('keydown', handleKeydown)
})

function getDirectGmailLink(recipient) {
  return buildGmailComposeUrl({
    to: recipient.email,
    recipients: [recipient],
    subject: 'Halo dari Website TRIVÉA'
  })
}

function validateForm() {
  errors.name = form.name.trim() ? '' : 'Nama lengkap wajib diisi.'
  errors.recipients = selectedRecipients.value.length
    ? ''
    : 'Pilih minimal 1 tujuan email tim.'
  errors.subject = form.subject.trim() ? '' : 'Topik atau kebutuhan wajib diisi.'
  errors.message = form.message.trim() ? '' : 'Detail pesan wajib diisi.'

  if (errors.name) {
    nameInputRef.value?.focus()
    return false
  }
  if (errors.recipients) {
    isDropdownOpen.value = true
    return false
  }
  if (errors.subject) {
    subjectInputRef.value?.focus()
    return false
  }
  if (errors.message) {
    messageInputRef.value?.focus()
    return false
  }
  return true
}

async function handleSubmitMessage() {
  if (!validateForm()) return

  isDropdownOpen.value = false
  lastSentInfo.value = null

  const cleanName = form.name.trim()
  const cleanSubject = form.subject.trim()
  const cleanMessage = form.message.trim()
  const currentRecipients = [...selectedRecipients.value]
  const targetEmails = currentRecipients.map((r) => r.email)
  const recipientNames = currentRecipients.map((r) => r.shortName)

  const gmailUrl = buildGmailComposeUrl({
    to: targetEmails,
    recipients: currentRecipients,
    name: cleanName,
    subject: cleanSubject,
    message: cleanMessage
  })
  fallbackGmailUrl.value = gmailUrl

  const result = await contactStore.submitContactMessage({
    name: cleanName,
    recipients: recipientNames,
    recipientEmails: targetEmails,
    subject: cleanSubject,
    message: cleanMessage,
    channel: 'mockapi'
  })

  if (!result.ok) {
    return
  }

  lastSentInfo.value = {
    id: result.record.id,
    source: result.source,
    composeUrl: gmailUrl,
    recipients: recipientNames.join(', '),
    subject: cleanSubject
  }

  // Bersihkan seluruh input form agar tampilan kembali rapi
  form.name = ''
  form.subject = ''
  form.message = ''
  contactStore.clearRecipients()
}

function formatMessageTime(isoString) {
  if (!isoString) return 'Baru saja'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return 'Baru saja'
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

function copyEmailAddress(email) {
  if (!navigator.clipboard) return
  navigator.clipboard.writeText(email)
  copiedEmail.value = email
  setTimeout(() => {
    if (copiedEmail.value === email) copiedEmail.value = ''
  }, 2200)
}
</script>
