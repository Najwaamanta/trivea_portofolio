<template>
  <section
    id="about"
    class="about-team-root relative py-20 sm:py-28 px-4 sm:px-8 border-t border-slate-900/80 hero-studio-backdrop overflow-hidden select-none"
  >
    <!-- Background Ambient Glow & Particles -->
    <div class="pointer-events-none absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] z-0"></div>
    <div class="pointer-events-none absolute -bottom-40 right-1/4 w-96 h-96 rounded-full bg-pink-600/10 blur-[120px] z-0"></div>

    <div class="relative z-10 max-w-6xl mx-auto space-y-12">
      <!-- Top Navigation & Header Bar -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-800/80">
        <!-- Section Title & Badge -->
        <div class="space-y-2">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-sky-500/30 text-xs font-mono text-sky-300">
            <span class="w-2 h-2 rounded-full bg-gradient-to-r from-sky-400 to-pink-500 animate-pulse"></span>
            <span>TENTANG TIM TRIVÉA</span>
            <span>•</span>
            <span class="text-pink-400 font-semibold">TRIO DEV</span>
          </div>
          <h2 class="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Profil Lengkap <span class="bg-gradient-to-r from-sky-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">Personel Tim</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Mengenal lebih dekat dedikasi teknis, spesialisasi keahlian, dan peran arsitektural ketiga talenta pengembang di balik website portofolio interaktif TRIVÉA.
          </p>
        </div>

        <!-- Right Side: Profile Switcher Pills (01 / 02 / 03) -->
        <div class="flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0">
          <span class="text-xs font-mono uppercase tracking-wider text-slate-400 shrink-0 whitespace-nowrap">Pindah Profil:</span>
          <div class="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <button
              v-for="(m, idx) in teamMembers"
              :key="m.id"
              type="button"
              :aria-pressed="selectedMemberIndex === idx"
              :class="[
                'px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0',
                selectedMemberIndex === idx
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-lg shadow-blue-600/25 scale-[1.02] border border-transparent'
                  : 'bg-[#090e22] text-slate-400 hover:text-white border border-slate-800 hover:border-sky-500/40'
              ]"
              @click="setMember(idx)"
            >
              <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-sky-300 font-semibold">{{ m.badge }}</span>
              <span class="truncate max-w-[130px] sm:max-w-none">{{ m.name.split(' ')[0] }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- MAIN INDIVIDUAL PROFILE: PERSON FIGURE DIRECTLY ON OPEN BACKGROUND (NO BOX / NO BORDER) -->
      <div class="relative py-2">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <!-- LEFT 5 COLUMNS: PERSON FIGURE DIRECTLY (NO BOX AROUND FIGURE) -->
          <div class="lg:col-span-5 relative flex flex-col items-center justify-end min-h-[380px] sm:min-h-[460px]">
            <!-- Subtle Watermark Strictly Behind the Person (z-index: 5) -->
            <div class="absolute inset-x-0 top-2 flex flex-col items-center pointer-events-none z-0 select-none">
              <span class="text-[11px] font-mono uppercase tracking-[0.38em] text-sky-400/80">
                TRIVÉA MEMBER {{ currentMember.badge }}
              </span>
              <span class="font-display font-black text-6xl sm:text-7xl lg:text-8xl text-white/10 text-center uppercase tracking-tighter mt-1">
                TRIVÉA
              </span>
            </div>

            <!-- Soft Studio Rim Halo Behind the Person -->
            <div
              :class="[
                'pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[75%] rounded-full blur-3xl z-10 bg-gradient-to-b transition-all duration-700 opacity-90',
                currentMember.haloGradient
              ]"
            ></div>

            <!-- Ground Pedestal Glow -->
            <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-sky-500/20 blur-xl rounded-full z-10 pointer-events-none"></div>

            <!-- Person Cutout Photo Standing Freely — Klik untuk buka detail anggota -->
            <div
              class="relative z-20 w-full flex items-end justify-center group/photo cursor-pointer"
              :title="`Lihat profil ${currentMember.name}`"
              @click="openMemberDetail(currentMember)"
            >
              <div :class="['origin-bottom transition-transform duration-500', getPhotoScaleClass(currentMember.slug)]">
                <img
                  :src="currentMember.photo"
                  :alt="currentMember.name"
                  class="w-[270px] sm:w-[330px] lg:w-[353px] h-[360px] sm:h-[440px] lg:h-[470px] max-w-full object-contain object-bottom drop-shadow-[0_28px_45px_rgba(0,0,0,0.95)] member-photo-fade transition-all duration-500 group-hover/photo:scale-[1.02] group-hover/photo:brightness-105"
                />
              </div>

              <!-- Floating Hint Badge on Hover -->
              <div class="pointer-events-none absolute bottom-8 px-3.5 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-sky-400/50 shadow-[0_4px_20px_rgba(56,189,248,0.35)] text-[11px] font-mono text-sky-200 flex items-center gap-1.5 opacity-0 group-hover/photo:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/photo:translate-y-0">
                <Info class="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                <span>Lihat Detail Profil</span>
              </div>
            </div>

            <!-- Quick Prev/Next Member Controls Beneath Portrait -->
            <div class="relative z-30 mt-4 flex items-center gap-3">
              <button
                type="button"
                aria-label="Profil sebelumnya"
                class="w-9 h-9 rounded-full bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-sky-400 text-slate-300 hover:text-white flex items-center justify-center transition"
                @click="prevMember"
              >
                <ChevronLeft class="w-4 h-4" />
              </button>

              <span class="text-xs font-mono text-slate-400">
                {{ selectedMemberIndex + 1 }} / {{ teamMembers.length }}
              </span>

              <button
                type="button"
                aria-label="Profil berikutnya"
                class="w-9 h-9 rounded-full bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-pink-400 text-slate-300 hover:text-white flex items-center justify-center transition"
                @click="nextMember"
              >
                <ChevronRight class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- RIGHT 7 COLUMNS: DETAILED MEMBER PROFILE & COMPETENCIES -->
          <div class="lg:col-span-7 space-y-6">
            <!-- Badges Bar -->
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-3 py-1 rounded-full bg-slate-900/90 border border-sky-500/30 text-xs font-mono text-sky-300">
                HALAMAN PROFIL ANGGOTA {{ currentMember.badge }}
              </span>
              <span class="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-xs font-mono text-blue-300">
                NIM: {{ currentMember.nim }}
              </span>
            </div>

            <!-- Member Name & Roles -->
            <div>
              <h3 class="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                {{ currentMember.name }}
              </h3>
              <p class="text-base sm:text-xl font-bold bg-gradient-to-r from-sky-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent mt-1.5">
                {{ currentMember.role }}
              </p>
              <p class="text-xs sm:text-sm font-mono text-slate-400 mt-1 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                <span>{{ currentMember.specialization }}</span>
              </p>
            </div>

            <!-- Bio Card (Glassmorphic) -->
            <div class="p-5 sm:p-6 rounded-2xl bg-[#090e22]/90 border border-slate-800/90 shadow-xl space-y-2">
              <div class="text-[11px] font-mono uppercase tracking-wider text-sky-400 font-semibold flex items-center gap-1.5">
                <Info class="w-3.5 h-3.5" />
                <span>TENTANG {{ currentMember.name.toUpperCase() }}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {{ currentMember.bio }}
              </p>
            </div>

            <!-- Keahlian Utama (Skill Badges) -->
            <div class="space-y-2.5">
              <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                <Sparkles class="w-3.5 h-3.5 text-pink-400" />
                <span>KEAHLIAN UTAMA &amp; TEKNOLOGI</span>
              </div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="skill in currentMember.skills"
                  :key="skill"
                  class="px-3 py-1.5 rounded-lg bg-[#0c142b] border border-sky-500/25 hover:border-sky-400/50 text-xs font-mono text-sky-200 shadow-sm transition"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Action Buttons: Hubungi + Social Channels -->
            <div class="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                class="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:opacity-95 text-xs sm:text-sm font-bold text-white flex items-center gap-2 shadow-lg shadow-blue-600/25 transition active:scale-95"
                @click="openContactModal(currentMember)"
              >
                <Send class="w-4 h-4" />
                <span>Hubungi Saya</span>
              </button>

              <a
                v-if="currentMember.socials?.github"
                :href="currentMember.socials.github"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
                title="GitHub"
              >
                <Github class="w-4 h-4 text-sky-400" />
                <span>GitHub</span>
              </a>

              <a
                v-if="currentMember.socials?.linkedin"
                :href="currentMember.socials.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
                title="LinkedIn"
              >
                <Linkedin class="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <a
                v-if="currentMember.socials?.email"
                :href="`mailto:${currentMember.socials.email}`"
                class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
                title="Kirim Email"
              >
                <Mail class="w-4 h-4 text-pink-400" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- ALL 3 MEMBERS OVERVIEW CARDS (NEAT SIDE-BY-SIDE COMPARISON) -->
      <div class="pt-10 border-t border-slate-800/80 space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-display font-bold text-lg sm:text-xl text-white">Ringkasan Ketiga Anggota Tim</h4>
            <p class="text-xs text-slate-400">Klik salah satu kartu untuk langsung beralih ke profil lengkapnya.</p>
          </div>
          <span class="text-xs font-mono text-sky-400 font-semibold">Total: 3 Personel</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(member, mIdx) in teamMembers"
            :key="member.id"
            :class="[
              'group rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden',
              selectedMemberIndex === mIdx
                ? 'bg-[#091129] border-sky-400/60 shadow-[0_0_30px_rgba(56,189,248,0.22)] -translate-y-1'
                : 'bg-[#070b1d]/90 border-slate-800 hover:border-slate-700 hover:bg-[#090f26]'
            ]"
            @click="setMember(mIdx)"
          >
            <!-- Top Card Header -->
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-900 border border-sky-500/30 text-sky-300">
                ANGGOTA {{ member.badge }}
              </span>
              <span
                :class="[
                  'text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold',
                  selectedMemberIndex === mIdx ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40' : 'text-slate-400'
                ]"
              >
                {{ member.slot }}
              </span>
            </div>

            <!-- Member Avatar & Basic Info -->
            <div class="flex items-center gap-3.5 mb-4">
              <div
                class="w-14 h-14 rounded-xl bg-slate-950 border border-sky-500/30 overflow-hidden shrink-0 flex items-end justify-center relative cursor-pointer group/thumb"
                :title="`Lihat detail ${member.name}`"
                @click.stop="openMemberDetail(member)"
              >
                <img :src="member.photo" :alt="member.name" class="w-full h-full object-cover object-top group-hover/thumb:scale-110 transition duration-300" />
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition duration-200">
                  <Info class="w-4 h-4 text-sky-300" />
                </div>
              </div>
              <div class="min-w-0">
                <div class="font-display font-bold text-sm text-white truncate group-hover:text-sky-300 transition">
                  {{ member.name }}
                </div>
                <div class="text-[11px] font-mono text-slate-400 truncate">{{ member.nim }}</div>
                <div class="text-[11px] font-medium text-pink-400 truncate mt-0.5">{{ member.role }}</div>
              </div>
            </div>

            <!-- Skills Preview -->
            <div class="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5 mb-4">
              <span
                v-for="s in member.skills.slice(0, 3)"
                :key="s"
                class="px-2 py-0.5 rounded bg-slate-900/80 text-[10px] font-mono text-slate-300 border border-slate-800"
              >
                {{ s }}
              </span>
              <span v-if="member.skills.length > 3" class="text-[10px] font-mono text-slate-500 self-center">
                +{{ member.skills.length - 3 }}
              </span>
            </div>

            <!-- Card Bottom Buttons -->
            <div class="flex items-center gap-2 pt-1">
              <button
                type="button"
                :class="[
                  'flex-1 py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition',
                  selectedMemberIndex === mIdx
                    ? 'bg-blue-600/25 border border-sky-400/50 text-sky-200 font-bold'
                    : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                ]"
                @click.stop="setMember(mIdx)"
              >
                <span>{{ selectedMemberIndex === mIdx ? 'Aktif' : 'Lihat Profil' }}</span>
              </button>
              <button
                type="button"
                class="py-2 px-3.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 text-white shadow-md hover:brightness-110 active:scale-95 shrink-0"
                :title="`Hubungi ${member.name}`"
                @click.stop="openContactModal(member)"
              >
                <Send class="w-3 h-3" />
                <span>Hubungi Saya</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MEMBER DETAIL MODAL — Klik foto → buka profil lengkap anggota -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-180 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="isMemberDetailOpen && detailMember"
          class="fixed inset-0 z-[110] bg-black/88 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden overscroll-none"
          role="dialog"
          aria-modal="true"
          :aria-label="`Detail profil ${detailMember.name}`"
          @click.self="closeMemberDetail"
        >
          <div
            class="relative max-w-4xl w-full max-h-[90vh] rounded-3xl bg-[#030612]/98 border border-slate-800/90 shadow-[0_20px_70px_rgba(0,0,0,0.9)] overflow-y-auto lg:overflow-hidden overscroll-contain"
            @click.stop
          >
            <!-- Top gradient accent bar -->
            <div class="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-pink-500 z-10"></div>

            <!-- Close Button -->
            <button
              type="button"
              aria-label="Tutup detail profil (Escape)"
              class="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 hover:border-pink-500 text-slate-300 hover:text-white flex items-center justify-center shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
              @click="closeMemberDetail"
            >
              <X class="w-5 h-5" />
            </button>

            <!-- CONTENT: 2-col on lg, stacked on mobile -->
            <div class="grid grid-cols-1 lg:grid-cols-5">

              <!-- LEFT: Photo Column -->
              <div
                class="lg:col-span-2 relative flex flex-col items-center justify-end min-h-[260px] sm:min-h-[340px] lg:min-h-[520px] overflow-hidden select-none"
                style="background: linear-gradient(180deg, #060b1e 0%, #030612 100%);"
              >
                <!-- Halo glow behind photo -->
                <div
                  :class="[
                    'pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 rounded-full blur-3xl opacity-80 bg-gradient-to-b',
                    detailMember.haloGradient
                  ]"
                ></div>
                <!-- Watermark badge -->
                <div class="absolute inset-x-0 top-6 flex flex-col items-center pointer-events-none z-0 select-none">
                  <span class="text-[10px] font-mono uppercase tracking-[0.35em] text-sky-400/70">TRIVÉA MEMBER {{ detailMember.badge }}</span>
                  <span class="font-display font-black text-5xl sm:text-6xl text-white/[.08] tracking-tighter mt-1">TRIVÉA</span>
                </div>
                <!-- Ground glow -->
                <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-6 bg-sky-500/20 blur-xl rounded-full z-10 pointer-events-none"></div>
                <!-- Photo -->
                <div :class="['relative z-20 origin-bottom', getPhotoScaleClass(detailMember.slug)]">
                  <img
                    :src="detailMember.photo"
                    :alt="detailMember.name"
                    class="w-[180px] sm:w-[225px] lg:w-[300px] h-[240px] sm:h-[300px] lg:h-[400px] max-w-full object-contain object-bottom member-photo-fade drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
                  />
                </div>
                <!-- Bottom nav arrows to cycle members inside modal -->
                <div class="absolute bottom-4 left-0 right-0 flex justify-center gap-3 z-30">
                  <button
                    type="button"
                    class="w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-sky-400 text-slate-300 hover:text-white flex items-center justify-center transition"
                    aria-label="Anggota sebelumnya"
                    @click="prevDetailMember"
                  >
                    <ChevronLeft class="w-4 h-4" />
                  </button>
                  <span class="flex items-center text-xs font-mono text-slate-400">{{ detailMemberIdx + 1 }} / {{ teamMembers.length }}</span>
                  <button
                    type="button"
                    class="w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-pink-400 text-slate-300 hover:text-white flex items-center justify-center transition"
                    aria-label="Anggota berikutnya"
                    @click="nextDetailMember"
                  >
                    <ChevronRight class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <!-- RIGHT: Info Column -->
              <div class="lg:col-span-3 p-6 sm:p-8 space-y-6 lg:overflow-y-auto lg:max-h-[90vh] overscroll-contain">
                <!-- Badges -->
                <div class="flex flex-wrap items-center gap-2.5 pt-2">
                  <span class="px-3 py-1 rounded-full bg-slate-900/90 border border-sky-500/30 text-xs font-mono text-sky-300">
                    ANGGOTA TIM {{ detailMember.badge }}
                  </span>
                  <span class="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-xs font-mono text-blue-300">
                    NIM: {{ detailMember.nim }}
                  </span>
                </div>

                <!-- Name & Role -->
                <div>
                  <h2 class="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
                    {{ detailMember.name }}
                  </h2>
                  <p class="text-base sm:text-lg font-bold bg-gradient-to-r from-sky-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent mt-1">
                    {{ detailMember.role }}
                  </p>
                  <p class="text-xs font-mono text-slate-400 mt-1 flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                    <span>{{ detailMember.specialization }}</span>
                  </p>
                </div>

                <!-- Bio -->
                <div class="p-4 sm:p-5 rounded-2xl bg-[#090e22]/90 border border-slate-800/90 space-y-2">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-sky-400 font-semibold flex items-center gap-1.5">
                    <Info class="w-3.5 h-3.5" />
                    <span>TENTANG {{ detailMember.name.split(' ')[0].toUpperCase() }}</span>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">{{ detailMember.bio }}</p>
                </div>

                <!-- Skills -->
                <div class="space-y-2">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                    <Sparkles class="w-3.5 h-3.5 text-pink-400" />
                    <span>KEAHLIAN UTAMA</span>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="skill in detailMember.skills"
                      :key="skill"
                      class="px-3 py-1.5 rounded-lg bg-[#0c142b] border border-sky-500/25 hover:border-sky-400/50 text-xs font-mono text-sky-200 shadow-sm transition"
                    >{{ skill }}</span>
                  </div>
                </div>

                <!-- Contact info row -->
                <div class="p-4 rounded-2xl bg-[#090e22]/90 border border-slate-800/90 space-y-2">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">INFORMASI KONTAK</div>
                  <div class="flex items-center gap-3 text-xs">
                    <div class="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
                      <Mail class="w-3.5 h-3.5" />
                    </div>
                    <span class="text-sky-300 font-mono font-semibold truncate">{{ detailMember.socials?.email || '-' }}</span>
                    <button
                      v-if="detailMember.socials?.email"
                      type="button"
                      class="ml-auto w-7 h-7 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white shrink-0 transition"
                      title="Salin email"
                      @click="copyEmail(detailMember.socials.email)"
                    >
                      <Copy class="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <!-- Action buttons -->
                <div class="flex flex-wrap items-center gap-3 pt-1 pb-2">
                  <button
                    type="button"
                    class="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:opacity-95 text-xs sm:text-sm font-bold text-white flex items-center gap-2 shadow-lg shadow-blue-600/25 transition active:scale-95"
                    @click="openContactModalFromDetail(detailMember)"
                  >
                    <Send class="w-4 h-4" />
                    <span>Hubungi Saya</span>
                  </button>

                  <a
                    v-if="detailMember.socials?.github"
                    :href="detailMember.socials.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
                  >
                    <Github class="w-4 h-4 text-sky-400" />
                    <span>GitHub</span>
                  </a>

                  <a
                    v-if="detailMember.socials?.linkedin"
                    :href="detailMember.socials.linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
                  >
                    <Linkedin class="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    v-if="detailMember.socials?.email"
                    :href="`mailto:${detailMember.socials.email}`"
                    class="px-4 py-3 rounded-xl bg-[#090e22] hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2 transition"
                    title="Kirim Email"
                  >
                    <Mail class="w-4 h-4 text-pink-400" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- CONTACT PERSONEL MODAL (EXACT 100% REPLICA OF THE USER'S REFERENCE SCREENSHOT) -->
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
            <!-- Close Button (X) at Top Right -->
            <button
              type="button"
              aria-label="Tutup jendela kontak (Escape)"
              class="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 hover:border-pink-500 text-slate-300 hover:text-white flex items-center justify-center shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
              @click="closeContactModal"
            >
              <X class="w-5 h-5" />
            </button>

            <!-- Centered Header (Exact Match to Reference Screenshot) -->
            <div class="text-center max-w-2xl mx-auto mb-10 sm:mb-12 pt-2">
              <div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-950/70 border border-blue-500/30 text-[11px] font-mono uppercase tracking-widest text-sky-300 mb-4">
                <Sparkles class="w-3.5 h-3.5 text-pink-400" />
                <span>KOLABORASI &amp; KONEKSI KOSMIK</span>
              </div>
              <h2 class="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                Mari Memulai <span class="bg-gradient-to-r from-sky-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">Misi Bersama</span>
              </h2>
              <p class="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
                Punya ide produk digital, proyek freelance, atau tawaran kolaborasi? Kirimkan pesan Anda kepada Tim Trivéa, kami akan merespons dalam 1x24 jam.
              </p>
            </div>

            <!-- 2-Column Layout (Exact Match to Reference Screenshot) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              
              <!-- LEFT COLUMN: Markas Trivéa + Kontak Langsung Personel -->
              <div class="lg:col-span-5 space-y-6">
                <!-- Card 1: Markas Trivéa -->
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

                  <!-- 3 Info Boxes -->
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
                          <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400">EMAIL RESMI TIM</div>
                          <div class="text-xs sm:text-sm font-bold text-sky-400 truncate">trivea.cosmicdev@gmail.com</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        class="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white shrink-0 transition"
                        title="Salin Email Tim"
                        @click="copyEmail('trivea.cosmicdev@gmail.com')"
                      >
                        <Copy class="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <!-- Social & Community Channels -->
                  <div class="pt-2 border-t border-slate-800/80">
                    <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-3">SALURAN SOSIAL &amp; KOMUNITAS</div>
                    <div class="flex flex-wrap items-center gap-2.5">
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-2 transition"
                      >
                        <Github class="w-3.5 h-3.5 text-sky-400" /> GitHub
                      </a>
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="px-3.5 py-2 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-2 transition"
                      >
                        <Linkedin class="w-3.5 h-3.5 text-sky-400" /> LinkedIn
                      </a>
                    </div>
                  </div>
                </div>

                <!-- Card 2: Kontak Langsung Personel (Exact Match to Reference Screenshot) -->
                <div class="rounded-2xl bg-[#070b1d]/90 border border-slate-800/90 p-5 sm:p-6 shadow-xl space-y-4">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">KONTAK LANGSUNG PERSONEL</div>
                  <div class="space-y-3">
                    <div
                      v-for="member in teamMembers"
                      :key="member.id"
                      :class="[
                        'p-3 rounded-xl bg-[#0b1126] border flex items-center justify-between gap-3 transition cursor-pointer',
                        activeContactMember?.id === member.id
                          ? 'border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.25)] ring-1 ring-sky-400/50'
                          : 'border-slate-800/90 hover:border-sky-500/40'
                      ]"
                      @click="selectContactPerson(member)"
                    >
                      <div class="flex items-center gap-3 min-w-0">
                        <div class="w-10 h-10 rounded-xl bg-slate-950 border border-sky-500/30 flex items-center justify-center shrink-0">
                          <span class="font-display font-black text-xs bg-gradient-to-r from-sky-400 to-pink-500 bg-clip-text text-transparent">
                            {{ member.badge }}
                          </span>
                        </div>
                        <div class="min-w-0">
                          <div class="font-display font-bold text-xs sm:text-sm text-white truncate">{{ member.name }}</div>
                          <div class="text-[11px] text-sky-400 truncate">{{ member.role }}</div>
                        </div>
                      </div>

                      <div class="flex items-center gap-2 shrink-0">
                        <a
                          v-if="member.socials?.linkedin"
                          :href="member.socials.linkedin"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-sky-400 transition"
                          :title="'LinkedIn ' + member.name"
                          @click.stop
                        >
                          <Linkedin class="w-3.5 h-3.5" />
                        </a>
                        <a
                          v-if="member.socials?.github"
                          :href="member.socials.github"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-pink-400 transition"
                          :title="'GitHub ' + member.name"
                          @click.stop
                        >
                          <Github class="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- RIGHT COLUMN: Kirim Pesan ke Tim Form (Exact Match to Reference Screenshot) -->
              <div class="lg:col-span-7 space-y-6">
                <form
                  class="relative rounded-2xl bg-[#070b1d]/90 border border-slate-800/90 p-6 sm:p-8 shadow-2xl space-y-5 overflow-hidden"
                  @submit.prevent="handleSubmitContactForm"
                >
                  <!-- Top Glowing Blue-Pink Gradient Accent Line -->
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

                  <!-- Compact MockAPI Inbox Preview (Exact Match to Reference Screenshot) -->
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

    <!-- TEAM MEMBER PHOTO LIGHTBOX MODAL (Direct, uncropped, high-quality viewer with backdrop click & Escape) -->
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
          v-if="isLightboxOpen && lightboxMember"
          class="fixed inset-0 z-[100] bg-black/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-hidden overscroll-none"
          tabindex="-1"
          role="dialog"
          aria-modal="true"
          :aria-label="`Tampilan besar foto ${lightboxMember.name}`"
          @click.self="closePhotoLightbox"
        >
          <!-- Top Floating Action Bar -->
          <div class="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-8 max-w-5xl mx-auto flex items-center justify-between pointer-events-auto z-10">
            <!-- Member Badge & Info in Lightbox Header -->
            <div class="flex items-center gap-2.5 bg-slate-950/85 backdrop-blur-md border border-slate-800 px-3.5 py-1.5 rounded-full shadow-lg">
              <span class="w-2 h-2 rounded-full bg-gradient-to-r from-sky-400 to-pink-500 animate-pulse"></span>
              <span class="text-xs font-mono font-bold text-white">{{ lightboxMember.name }}</span>
              <span class="text-[11px] font-mono text-slate-400 hidden sm:inline">• NIM: {{ lightboxMember.nim }}</span>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 font-semibold hidden md:inline-block">
                {{ lightboxMember.slot }}
              </span>
            </div>

            <!-- Close Button (X) -->
            <button
              type="button"
              aria-label="Tutup tampilan foto (Escape)"
              class="w-10 h-10 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 hover:border-pink-500 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
              @click="closePhotoLightbox"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- Lightbox Content Container -->
          <div
            class="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center justify-center select-none"
            @click.stop
          >
            <!-- Ambient Rim Halo Glow Behind the Large Photo -->
            <div
              :class="[
                'pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[500px] h-[70vw] max-h-[500px] rounded-full blur-[90px] z-0 bg-gradient-to-b opacity-80',
                lightboxMember.haloGradient
              ]"
            ></div>

            <!-- Photo Large View - High quality, uncropped, perfect proportions -->
            <div class="relative z-10 w-full flex items-center justify-center py-4 sm:py-6">
              <img
                :src="lightboxMember.photo"
                :alt="`Foto ${lightboxMember.name}`"
                class="max-h-[68vh] sm:max-h-[76vh] w-auto max-w-[90vw] object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] transition-all duration-300 animate-in zoom-in-95"
              />
            </div>

            <!-- Bottom Floating Caption Card -->
            <div class="relative z-10 px-5 py-2.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800/90 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left max-w-xl w-full">
              <div>
                <div class="font-display font-bold text-sm sm:text-base text-white">
                  {{ lightboxMember.name }}
                </div>
                <div class="text-xs text-sky-400 font-medium">
                  {{ lightboxMember.role }}
                </div>
              </div>
              <div class="text-[11px] font-mono text-slate-400">
                Tekan <kbd class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">ESC</kbd> atau klik di luar untuk menutup
              </div>
            </div>

            <!-- Left / Right Navigation in Lightbox -->
            <button
              type="button"
              aria-label="Foto anggota sebelumnya"
              class="absolute -left-2 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-sky-400 text-slate-300 hover:text-white flex items-center justify-center shadow-2xl transition hover:scale-110 active:scale-95"
              @click.stop="prevLightboxMember"
            >
              <ChevronLeft class="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Foto anggota berikutnya"
              class="absolute -right-2 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-pink-400 text-slate-300 hover:text-white flex items-center justify-center shadow-2xl transition hover:scale-110 active:scale-95"
              @click.stop="nextLightboxMember"
            >
              <ChevronRight class="w-5 h-5" />
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- TOAST NOTIFICATION -->
    <div
      v-if="toastMessage"
      class="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 border border-sky-400/50 text-white text-xs font-medium shadow-2xl animate-in slide-in-from-bottom-3 duration-200"
    >
      <span class="w-2 h-2 rounded-full bg-gradient-to-r from-sky-400 to-pink-500"></span>
      <span>{{ toastMessage }}</span>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Sparkles,
  CheckCircle2,
  Send,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  X,
  ZoomIn,
  Phone,
  Clock,
  Copy,
  ExternalLink,
  Rocket,
  MapPin,
  User
} from 'lucide-vue-next'
import { useTeamStore } from '@/stores/team'
import { useContactStore } from '@/stores/contact'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'
import { TEAM_EMAIL, openGmailCompose } from '@/composables/useGmailCompose'

const router = useRouter()
const teamStore = useTeamStore()
const contactStore = useContactStore()
const { teamMembers, activeIndex } = storeToRefs(teamStore)

const selectedMemberIndex = ref(activeIndex.value ?? 0)

const currentMember = computed(() => {
  return teamMembers.value[selectedMemberIndex.value] || teamMembers.value[0]
})

function setMember(idx) {
  selectedMemberIndex.value = idx
  teamStore.selectMember(idx)
}

function getPhotoScaleClass(slug) {
  if (slug === 'syepria') return 'scale-[1.16]'
  if (slug === 'aulia') return 'scale-[0.97]'
  return 'scale-100'
}

function nextMember() {
  const total = teamMembers.value.length
  const nextIdx = (selectedMemberIndex.value + 1) % total
  setMember(nextIdx)
}

function prevMember() {
  const total = teamMembers.value.length
  const prevIdx = (selectedMemberIndex.value - 1 + total) % total
  setMember(prevIdx)
}

// Lightbox Modal State & Handlers
const isLightboxOpen = ref(false)
const lightboxMember = ref(null)

function openPhotoLightbox(member) {
  lightboxMember.value = member || currentMember.value
  isLightboxOpen.value = true
}

function closePhotoLightbox() {
  isLightboxOpen.value = false
  lightboxMember.value = null
}

function prevLightboxMember() {
  if (!lightboxMember.value) return
  const currentIdx = teamMembers.value.findIndex(m => m.id === lightboxMember.value.id)
  const total = teamMembers.value.length
  const prevIdx = (currentIdx - 1 + total) % total
  lightboxMember.value = teamMembers.value[prevIdx]
}

function nextLightboxMember() {
  if (!lightboxMember.value) return
  const currentIdx = teamMembers.value.findIndex(m => m.id === lightboxMember.value.id)
  const total = teamMembers.value.length
  const nextIdx = (currentIdx + 1) % total
  lightboxMember.value = teamMembers.value[nextIdx]
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    if (isMemberDetailOpen.value) {
      closeMemberDetail()
    } else if (isLightboxOpen.value) {
      closePhotoLightbox()
    } else if (isContactModalOpen.value) {
      closeContactModal()
    }
  } else if (isLightboxOpen.value) {
    if (e.key === 'ArrowLeft') {
      prevLightboxMember()
    } else if (e.key === 'ArrowRight') {
      nextLightboxMember()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

// Contact Modal State (Targeted directly to the clicked member)
const isContactModalOpen = ref(false)
const activeContactMember = ref(null)

function openContactModal(member) {
  const target = member || currentMember.value
  if (target) {
    contactStore.selectSingleRecipient(target.slug || target.socials?.email)
  }

  const contactEl = document.getElementById('contact')
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.pushState(null, '', '#contact')
  } else {
    router.push({ path: '/', hash: '#contact' })
  }
}

function closeContactModal() {
  isContactModalOpen.value = false
  activeContactMember.value = null
}

// Member Detail Modal (klik foto → profil lengkap)
const isMemberDetailOpen = ref(false)
const detailMember = ref(null)

useBodyScrollLock(() => isMemberDetailOpen.value || isContactModalOpen.value || isLightboxOpen.value)

const detailMemberIdx = computed(() => {
  if (!detailMember.value) return 0
  return teamMembers.value.findIndex(m => m.id === detailMember.value.id)
})

function openMemberDetail(member) {
  detailMember.value = member || currentMember.value
  isMemberDetailOpen.value = true
}

function closeMemberDetail() {
  isMemberDetailOpen.value = false
  detailMember.value = null
}

function prevDetailMember() {
  if (!detailMember.value) return
  const total = teamMembers.value.length
  const idx = (detailMemberIdx.value - 1 + total) % total
  detailMember.value = teamMembers.value[idx]
}

function nextDetailMember() {
  if (!detailMember.value) return
  const total = teamMembers.value.length
  const idx = (detailMemberIdx.value + 1) % total
  detailMember.value = teamMembers.value[idx]
}

// Hubungi Saya dari dalam member detail modal → tutup detail, buka kontak
function openContactModalFromDetail(member) {
  closeMemberDetail()
  openContactModal(member)
}

function cleanPhone(phone) {
  if (!phone) return ''
  return String(phone).replace(/[^0-9]/g, '')
}

// Toast notification helper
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

// Select a specific person inside the contact modal (Kontak Langsung Personel list)
function selectContactPerson(member) {
  activeContactMember.value = member
}

// Contact form state
const contactForm = ref({
  name: '',
  email: '',
  subject: 'Pembuatan Web / Fullstack App',
  message: ''
})

// Mock sent-messages inbox (simulates MockAPI)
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

  const target = activeContactMember.value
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
/* Scoped styles specifically for Tentang Tim - Absolutely 0% impact on Home */
.about-team-root {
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
