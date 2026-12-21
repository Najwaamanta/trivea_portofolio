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
        class="fixed inset-0 z-[140] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-hidden overscroll-none"
        role="dialog"
        aria-modal="true"
        aria-label="Konfirmasi Hapus Data"
        @click.self="!loading && $emit('close')"
      >
        <div
          class="relative w-full max-w-md rounded-2xl bg-[#070b1d] border border-rose-500/35 shadow-[0_24px_70px_rgba(0,0,0,0.92)] overflow-hidden"
          @click.stop
        >
          <div class="h-1 w-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500"></div>

          <div class="p-6 space-y-5">
            <div class="flex items-start gap-3.5">
              <div class="w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center text-rose-400 shrink-0">
                <Trash2 class="w-5 h-5" />
              </div>
              <div class="space-y-1 min-w-0">
                <h3 class="font-display font-bold text-lg text-white">
                  Hapus {{ typeLabel }}?
                </h3>
                <p class="text-xs text-slate-400 leading-relaxed">
                  Data <span class="text-white font-semibold">"{{ itemTitle }}"</span> akan dihapus permanen
                  <span v-if="source === 'mockapi'">dari resource <code class="text-pink-300">MockAPI.io</code>.</span>
                  <span v-else>dari penyimpanan lokal.</span>
                </p>
              </div>
            </div>

            <div class="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                :disabled="loading"
                class="px-4 py-2.5 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white disabled:opacity-50 transition"
                @click="$emit('close')"
              >
                Batal
              </button>
              <button
                type="button"
                :disabled="loading"
                class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:brightness-110 disabled:opacity-60 text-xs font-bold text-white flex items-center gap-2 shadow-lg shadow-rose-600/25 transition"
                @click="$emit('confirm')"
              >
                <Loader2 v-if="loading" class="w-3.5 h-3.5 animate-spin" />
                <Trash2 v-else class="w-3.5 h-3.5" />
                <span>{{ loading ? 'Menghapus...' : 'Ya, Hapus Data' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { Trash2, Loader2 } from 'lucide-vue-next'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'project' // 'project' | 'certificate' | 'techstack'
  },
  itemTitle: {
    type: String,
    default: ''
  },
  loading: {
    type: Boolean,
    default: false
  },
  source: {
    type: String,
    default: 'mockapi'
  }
})

const emit = defineEmits(['close', 'confirm'])

useBodyScrollLock(() => props.open)

const typeLabel = computed(() => {
  if (props.type === 'certificate') return 'Sertifikat'
  if (props.type === 'techstack') return 'Grup Tech Stack'
  return 'Project'
})

function handleKeydown(e) {
  if (e.key === 'Escape' && props.open && !props.loading) {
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
