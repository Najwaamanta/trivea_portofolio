<template>
  <DefaultLayout>
    <section
      class="member-detail-root relative min-h-screen pt-24 sm:pt-28 pb-20 px-4 sm:px-8 hero-studio-backdrop overflow-hidden select-none"
    >
      <!-- Background Ambient Glow -->
      <div class="pointer-events-none absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] z-0"></div>
      <div class="pointer-events-none absolute -bottom-40 right-1/4 w-96 h-96 rounded-full bg-pink-600/10 blur-[120px] z-0"></div>

      <div v-if="member" class="relative z-10 max-w-6xl mx-auto space-y-12">
        <!-- Top Bar: Back Button & Quick Member Switcher Links -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div class="flex flex-wrap items-center gap-3">
            <RouterLink
              to="/"
              class="px-4 py-2 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-sky-400/50 text-xs font-semibold text-slate-200 flex items-center gap-2 transition"
            >
              <ArrowLeft class="w-4 h-4 text-sky-400" />
              <span>Kembali ke Home</span>
            </RouterLink>

            <RouterLink
              :to="{ path: '/', hash: '#about' }"
              class="px-4 py-2 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-pink-400/50 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-2 transition"
            >
              <Users class="w-4 h-4 text-pink-400" />
              <span>Semua Anggota Tim</span>
            </RouterLink>
          </div>

          <!-- Direct URL Switcher for Najwa / Syepria / Aulia -->
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">Profil Lain:</span>
            <RouterLink
              v-for="m in teamMembers"
              :key="m.id"
              :to="{ name: 'member-detail', params: { slug: m.slug } }"
              :class="[
                'px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2',
                m.slug === member.slug
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-lg shadow-blue-600/25 border border-transparent'
                  : 'bg-[#090e22] text-slate-400 hover:text-white border border-slate-800 hover:border-sky-500/40'
              ]"
            >
              <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-sky-300 font-semibold">{{ m.badge }}</span>
              <span>{{ m.name.split(' ')[0] }}</span>
            </RouterLink>
          </div>
        </div>

        <!-- Main Member Detail Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <!-- LEFT 5 COLUMNS: Member Portrait -->
          <div class="lg:col-span-5 lg:sticky lg:top-28 relative flex flex-col items-center justify-start pt-4 min-h-[380px] sm:min-h-[460px]">
            <div class="absolute inset-x-0 top-2 flex flex-col items-center pointer-events-none z-0 select-none">
              <span class="text-[11px] font-mono uppercase tracking-[0.38em] text-sky-400/80">
                TRIVÉA MEMBER {{ member.badge }}
              </span>
              <span class="font-display font-black text-6xl sm:text-7xl lg:text-8xl text-white/10 text-center uppercase tracking-tighter mt-1">
                TRIVÉA
              </span>
            </div>

            <div
              :class="[
                'pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[75%] rounded-full blur-3xl z-10 bg-gradient-to-b opacity-90',
                member.haloGradient
              ]"
            ></div>

            <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-sky-500/20 blur-xl rounded-full z-10 pointer-events-none"></div>

            <div class="relative z-20 w-full flex items-end justify-center">
              <div :class="['origin-bottom', getPhotoScaleClass(member.slug)]">
                <img
                  :src="member.photo"
                  :alt="member.name"
                  class="w-[270px] sm:w-[330px] lg:w-[353px] h-[360px] sm:h-[440px] lg:h-[470px] max-w-full object-contain object-bottom drop-shadow-[0_28px_45px_rgba(0,0,0,0.95)] member-photo-fade"
                />
              </div>
            </div>
          </div>

          <!-- RIGHT 7 COLUMNS: Detailed Member Information -->
          <div class="lg:col-span-7 space-y-6">
            <!-- Badges -->
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-3 py-1 rounded-full bg-slate-900/90 border border-sky-500/30 text-xs font-mono text-sky-300">
                DETAIL ANGGOTA {{ member.badge }}
              </span>
              <span class="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-xs font-mono text-blue-300">
                NIM: {{ member.nim }}
              </span>
            </div>

            <!-- Name & Role -->
            <div>
              <h1 class="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                {{ member.name }}
              </h1>
              <p class="text-base sm:text-xl font-bold bg-gradient-to-r from-sky-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent mt-1.5">
                {{ member.role }}
              </p>
              <p class="text-xs sm:text-sm font-mono text-slate-400 mt-1 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                <span>{{ member.specialization }}</span>
              </p>
            </div>

            <!-- Bio -->
            <div class="p-5 sm:p-6 rounded-2xl bg-[#090e22]/90 border border-slate-800/90 shadow-xl space-y-2">
              <div class="text-[11px] font-mono uppercase tracking-wider text-sky-400 font-semibold flex items-center gap-1.5">
                <Info class="w-3.5 h-3.5" />
                <span>TENTANG {{ member.name.toUpperCase() }}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {{ member.bio }}
              </p>
            </div>

            <!-- Skills -->
            <div class="space-y-2.5">
              <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                <Sparkles class="w-3.5 h-3.5 text-pink-400" />
                <span>KEAHLIAN UTAMA &amp; TEKNOLOGI</span>
              </div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="skill in member.skills"
                  :key="skill"
                  class="px-3 py-1.5 rounded-lg bg-[#0c142b] border border-sky-500/25 text-xs font-mono text-sky-200 shadow-sm"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Contact Info Box -->
            <div class="p-4 sm:p-5 rounded-2xl bg-[#090e22]/90 border border-slate-800/90 space-y-3">
              <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                INFORMASI KONTAK
              </div>
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
                    <Mail class="w-4 h-4" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400">EMAIL</div>
                    <a
                      v-if="member.socials?.email"
                      :href="`mailto:${member.socials.email}`"
                      class="text-xs sm:text-sm font-mono font-semibold text-sky-300 hover:text-sky-200 truncate block"
                    >
                      {{ member.socials.email }}
                    </a>
                  </div>
                </div>
                <button
                  v-if="member.socials?.email"
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5 transition"
                  @click="copyEmail(member.socials.email)"
                >
                  <Copy class="w-3.5 h-3.5" />
                  <span>Salin</span>
                </button>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                class="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:opacity-95 text-xs sm:text-sm font-bold text-white flex items-center gap-2 shadow-lg shadow-blue-600/25 transition active:scale-95"
                @click="openContactModal(member)"
              >
                <Send class="w-4 h-4" />
                <span>Hubungi Saya</span>
              </button>

              <a
                v-if="member.socials?.github"
                :href="member.socials.github"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
              >
                <Github class="w-4 h-4 text-sky-400" />
                <span>GitHub</span>
              </a>

              <a
                v-if="member.socials?.linkedin"
                :href="member.socials.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
              >
                <Linkedin class="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <a
                v-if="member.socials?.email"
                :href="`mailto:${member.socials.email}`"
                class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
              >
                <Mail class="w-4 h-4 text-pink-400" />
                <span>Kirim Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Fallback if slug does not match any member -->
      <div v-else class="relative z-10 max-w-2xl mx-auto text-center py-24 space-y-6">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-pink-500/30 text-xs font-mono text-pink-300">
          PROFIL TIDAK DITEMUKAN
        </div>
        <h1 class="font-display font-black text-3xl sm:text-4xl text-white">
          Anggota Tim Tidak Tersedia
        </h1>
        <p class="text-sm text-slate-400">
          URL anggota tim tidak ditemukan. Silakan pilih salah satu anggota tim TRIVÉA di bawah ini atau kembali ke Home.
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <RouterLink
            v-for="m in teamMembers"
            :key="m.id"
            :to="{ name: 'member-detail', params: { slug: m.slug } }"
            class="px-4 py-2.5 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-sky-400/50 text-xs font-bold text-white transition"
          >
            {{ m.name }}
          </RouterLink>
          <RouterLink
            to="/"
            class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-pink-500 text-xs font-bold text-white"
          >
            Kembali ke Home
          </RouterLink>
        </div>
      </div>

      <!-- CONTACT MODAL (Consistent with reference layout) -->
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
            v-if="isContactModalOpen"
            class="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden overscroll-none"
            role="dialog"
            aria-modal="true"
            aria-label="Modal Kontak Tim TRIVÉA"
            @click.self="closeContactModal"
          >
            <div
              class="relative max-w-6xl w-full rounded-3xl bg-[#030612]/98 border border-slate-800/90 shadow-[0_20px_70px_rgba(0,0,0,0.9)] p-4 sm:p-8 max-h-[92vh] overflow-y-auto overscroll-contain select-none"
              @click.stop
            >
              <button
                type="button"
                aria-label="Tutup jendela kontak (Escape)"
                class="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 hover:border-pink-500 text-slate-300 hover:text-white flex items-center justify-center shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
                @click="closeContactModal"
              >
                <X class="w-5 h-5" />
              </button>

              <div class="text-center max-w-2xl mx-auto mb-10 sm:mb-12 pt-2">
                <div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-950/70 border border-blue-500/30 text-[11px] font-mono uppercase tracking-widest text-sky-300 mb-4">
                  <Sparkles class="w-3.5 h-3.5 text-pink-400" />
                  <span>KOLABORASI &amp; KONEKSI KOSMIK</span>
                </div>
                <h2 class="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                  Mari Memulai <span class="bg-gradient-to-r from-sky-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">Misi Bersama</span>
                </h2>
                <p class="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
                  Punya ide produk digital, proyek freelance, atau tawaran kolaborasi? Kirimkan pesan Anda kepada {{ activeContactMember?.name || 'Tim Trivéa' }}, kami akan merespons dalam 1x24 jam.
                </p>
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                <!-- LEFT COLUMN -->
                <div class="lg:col-span-5 space-y-6">
                  <div class="rounded-2xl bg-[#070b1d]/90 border border-slate-800/90 p-5 sm:p-7 space-y-5 shadow-xl">
                    <div>
                      <div class="flex items-center gap-2 text-white font-display font-bold text-base sm:text-lg">
                        <Rocket class="w-5 h-5 text-sky-400" />
                        <span>Markas Trivéa</span>
                      </div>
                      <p class="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                        Tim kami berbasis di Indonesia dan terbuka untuk kerja remote secara global maupun proyek kolaboratif on-site.
                      </p>
                    </div>

                    <div class="space-y-3">
                      <div class="p-3.5 rounded-xl bg-[#0b1126] border border-slate-800/90 flex items-center gap-3.5">
                        <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
                          <MapPin class="w-4 h-4" />
                        </div>
                        <div>
                          <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400">LOKASI UTAMA</div>
                          <div class="text-xs sm:text-sm font-bold text-white">Jakarta - Bandung - Yogyakarta, Indonesia</div>
                        </div>
                      </div>

                      <div class="p-3.5 rounded-xl bg-[#0b1126] border border-slate-800/90 flex items-center gap-3.5">
                        <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
                          <Clock class="w-4 h-4" />
                        </div>
                        <div>
                          <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400">WAKTU RESPONS</div>
                          <div class="text-xs sm:text-sm font-bold text-white">&lt; 24 Jam (Hari Kerja &amp; Akhir Pekan)</div>
                        </div>
                      </div>

                      <div class="p-3.5 rounded-xl bg-[#0b1126] border border-slate-800/90 flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3.5 min-w-0">
                          <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
                            <Mail class="w-4 h-4" />
                          </div>
                          <div class="min-w-0">
                            <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                              EMAIL {{ activeContactMember ? activeContactMember.name.split(' ')[0].toUpperCase() : 'RESMI TIM' }}
                            </div>
                            <div class="text-xs sm:text-sm font-bold text-sky-400 truncate">
                              {{ activeContactMember?.socials?.email || 'trivea.cosmicdev@gmail.com' }}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          class="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white shrink-0 transition"
                          title="Salin Email"
                          @click="copyEmail(activeContactMember?.socials?.email || 'trivea.cosmicdev@gmail.com')"
                        >
                          <Copy class="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div class="pt-2 border-t border-slate-800/80">
                      <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-3">SALURAN SOSIAL &amp; KOMUNITAS</div>
                      <div class="flex flex-wrap items-center gap-2.5">
                        <a
                          :href="activeContactMember?.socials?.github || 'https://github.com'"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-2 transition"
                        >
                          <Github class="w-3.5 h-3.5 text-sky-400" /> GitHub
                        </a>
                        <a
                          :href="activeContactMember?.socials?.linkedin || 'https://linkedin.com'"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-2 transition"
                        >
                          <Linkedin class="w-3.5 h-3.5 text-sky-400" /> LinkedIn
                        </a>
                      </div>
                    </div>
                  </div>

                  <div class="rounded-2xl bg-[#070b1d]/90 border border-slate-800/90 p-5 sm:p-6 shadow-xl space-y-4">
                    <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">KONTAK LANGSUNG PERSONEL</div>
                    <div class="space-y-3">
                      <div
                        v-for="m in teamMembers"
                        :key="m.id"
                        :class="[
                          'p-3 rounded-xl bg-[#0b1126] border flex items-center justify-between gap-3 transition cursor-pointer',
                          activeContactMember?.id === m.id
                            ? 'border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.25)] ring-1 ring-sky-400/50'
                            : 'border-slate-800/90 hover:border-sky-500/40'
                        ]"
                        @click="activeContactMember = m"
                      >
                        <div class="flex items-center gap-3 min-w-0">
                          <div class="w-10 h-10 rounded-xl bg-slate-950 border border-sky-500/30 flex items-center justify-center shrink-0">
                            <span class="font-display font-black text-xs bg-gradient-to-r from-sky-400 to-pink-500 bg-clip-text text-transparent">
                              {{ m.badge }}
                            </span>
                          </div>
                          <div class="min-w-0">
                            <div class="font-display font-bold text-xs sm:text-sm text-white truncate">{{ m.name }}</div>
                            <div class="text-[11px] text-sky-400 truncate">{{ m.role }}</div>
                          </div>
                        </div>

                        <div class="flex items-center gap-2 shrink-0">
                          <a
                            v-if="m.socials?.linkedin"
                            :href="m.socials.linkedin"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-sky-400 transition"
                            :title="'LinkedIn ' + m.name"
                            @click.stop
                          >
                            <Linkedin class="w-3.5 h-3.5" />
                          </a>
                          <a
                            v-if="m.socials?.github"
                            :href="m.socials.github"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-pink-400 transition"
                            :title="'GitHub ' + m.name"
                            @click.stop
                          >
                            <Github class="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- RIGHT COLUMN -->
                <div class="lg:col-span-7 space-y-6">
                  <form
                    class="relative rounded-2xl bg-[#070b1d]/90 border border-slate-800/90 p-6 sm:p-8 shadow-2xl space-y-5 overflow-hidden"
                    @submit.prevent="handleSubmitContactForm"
                  >
                    <div class="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-pink-500"></div>

                    <div>
                      <h3 class="font-display font-bold text-xl sm:text-2xl text-white">Kirim Pesan ke Tim</h3>
                      <p class="text-xs sm:text-sm text-slate-400 mt-1">
                        Isi formulir di bawah ini dengan kebutuhan Anda. Kami siap merancang solusi digital terbaik.
                      </p>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label class="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2">
                          NAMA LENGKAP <span class="text-sky-400">*</span>
                        </label>
                        <div class="relative">
                          <User class="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            v-model="contactForm.name"
                            type="text"
                            required
                            placeholder="Contoh: Budi Santoso"
                            class="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#0b1126] border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                          />
                        </div>
                      </div>

                      <div>
                        <label class="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2">
                          ALAMAT EMAIL <span class="text-sky-400">*</span>
                        </label>
                        <div class="relative">
                          <Mail class="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            v-model="contactForm.email"
                            type="email"
                            required
                            placeholder="nama@perusahaan.com"
                            class="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#0b1126] border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label class="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2">
                        TOPIK / KEBUTUHAN
                      </label>
                      <select
                        v-model="contactForm.subject"
                        class="w-full px-4 py-3 rounded-xl bg-[#0b1126] border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-sky-400"
                      >
                        <option value="Pembuatan Web / Fullstack App">Pembuatan Web / Fullstack App</option>
                        <option value="Integrasi REST API & MockAPI">Integrasi REST API &amp; MockAPI</option>
                        <option value="Desain 3D UI/UX & Interaksi">Desain 3D UI/UX &amp; Interaksi</option>
                        <option value="Kolaborasi Proyek Tim">Kolaborasi Proyek Tim</option>
                      </select>
                    </div>

                    <div>
                      <label class="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2">
                        DETAIL PESAN <span class="text-sky-400">*</span>
                      </label>
                      <textarea
                        v-model="contactForm.message"
                        rows="4"
                        required
                        placeholder="Ceritakan proyek, target waktu, atau pertanyaan yang ingin Anda diskusikan..."
                        class="w-full px-4 py-3 rounded-xl bg-[#0b1126] border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      class="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 hover:from-blue-500 hover:to-pink-500 text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition active:scale-[0.99]"
                    >
                      <Send class="w-4 h-4" />
                      <span>Kirim Pesan Sekarang</span>
                    </button>

                    <div class="pt-4 border-t border-slate-800/80">
                      <div class="flex items-center justify-between mb-2">
                        <span class="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          Pesan Terkirim via MockAPI ({{ mockMessages.length }})
                        </span>
                        <span class="text-[11px] text-sky-400 font-mono">Konfigurasi MockAPI</span>
                      </div>

                      <div class="space-y-2 max-h-36 overflow-y-auto pr-1">
                        <div
                          v-for="msg in mockMessages"
                          :key="msg.id"
                          class="p-3 rounded-xl bg-[#0b1126] border border-slate-800 text-xs space-y-1"
                        >
                          <div class="flex items-center justify-between">
                            <span class="font-semibold text-white">{{ msg.name }}</span>
                            <span class="text-[10px] font-mono text-pink-400">{{ msg.subject }}</span>
                          </div>
                          <p class="text-slate-300">{{ msg.message }}</p>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>

      <!-- TOAST NOTIFICATION -->
      <div
        v-if="toastMessage"
        class="fixed bottom-6 right-6 z-[120] flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 border border-sky-400/50 text-white text-xs font-medium shadow-2xl"
      >
        <span class="w-2 h-2 rounded-full bg-gradient-to-r from-sky-400 to-pink-500"></span>
        <span>{{ toastMessage }}</span>
      </div>
    </section>
  </DefaultLayout>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  ArrowLeft,
  Users,
  Info,
  Sparkles,
  CheckCircle2,
  Send,
  Github,
  Linkedin,
  Mail,
  Copy,
  X,
  Rocket,
  MapPin,
  Clock,
  User
} from 'lucide-vue-next'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useTeamStore } from '@/stores/team'
import { useContactStore } from '@/stores/contact'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'
import { TEAM_EMAIL, openGmailCompose } from '@/composables/useGmailCompose'

const route = useRoute()
const router = useRouter()
const teamStore = useTeamStore()
const contactStore = useContactStore()
const { teamMembers } = storeToRefs(teamStore)

const member = computed(() => teamStore.getMemberBySlug(route.params.slug))

function getPhotoScaleClass(slug) {
  if (slug === 'syepria') return 'scale-[1.16]'
  if (slug === 'aulia') return 'scale-[0.97]'
  return 'scale-100'
}

const isContactModalOpen = ref(false)
const activeContactMember = ref(null)

useBodyScrollLock(isContactModalOpen)

function openContactModal(targetMember) {
  const target = targetMember || member.value
  if (target) {
    contactStore.selectSingleRecipient(target.slug || target.socials?.email)
  }
  router.push({ path: '/', hash: '#contact' })
}

function closeContactModal() {
  isContactModalOpen.value = false
  activeContactMember.value = null
}

function handleKeydown(e) {
  if (e.key === 'Escape' && isContactModalOpen.value) {
    closeContactModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const toastMessage = ref('')
let toastTimeout = null

function triggerToast(msg) {
  toastMessage.value = msg
  if (toastTimeout) clearTimeout(toastTimeout)
  toastTimeout = setTimeout(() => {
    toastMessage.value = ''
  }, 3500)
}

function copyEmail(email) {
  if (!email) return
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email)
    triggerToast(`Alamat email ${email} berhasil disalin ke clipboard!`)
  }
}

const contactForm = ref({
  name: '',
  email: '',
  subject: 'Pembuatan Web / Fullstack App',
  message: ''
})

const mockMessages = ref([
  {
    id: 1,
    name: 'Koordinator Proyek Web',
    subject: 'Pembuatan Web / Fullstack App',
    message: 'Tata letak profil tanpa kotak, Eksplorasi Portfolio Tim, dan halaman Kontak sangat rapi!'
  }
])

function handleSubmitContactForm() {
  if (!contactForm.value.name || !contactForm.value.email || !contactForm.value.message) return
  const target = activeContactMember.value || member.value
  const targetEmail = target?.socials?.email || TEAM_EMAIL

  openGmailCompose({
    to: targetEmail,
    name: contactForm.value.name.trim(),
    email: contactForm.value.email.trim(),
    subject: contactForm.value.subject,
    message: contactForm.value.message.trim()
  })

  mockMessages.value.unshift({
    id: Date.now(),
    name: contactForm.value.name,
    subject: contactForm.value.subject,
    message: contactForm.value.message
  })
  triggerToast(`Mengarahkan ke Gmail (${targetEmail})...`)
  contactForm.value = { name: '', email: '', subject: 'Pembuatan Web / Fullstack App', message: '' }
}
</script>

<style scoped>
.member-detail-root {
  background:
    radial-gradient(circle at 18% 22%, rgba(37, 99, 235, 0.22) 0%, transparent 48%),
    radial-gradient(circle at 82% 28%, rgba(236, 72, 153, 0.18) 0%, transparent 45%),
    linear-gradient(180deg, #030612 0%, #060b1e 50%, #030612 100%);
}

.member-photo-fade {
  mask-image: linear-gradient(to bottom, #000000 75%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, #000000 75%, transparent 100%);
}
</style>
