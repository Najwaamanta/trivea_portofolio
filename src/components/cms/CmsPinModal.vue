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
        aria-label="Akses CMS Portfolio TRIVÉA"
        @click.self="$emit('close')"
      >
        <div
          class="relative w-full max-w-sm rounded-3xl bg-[#070b1d] border border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.92)] overflow-hidden"
          @click.stop
        >
          <div class="h-1 w-full bg-gradient-to-r from-sky-400 via-indigo-500 to-pink-500"></div>

          <button
            type="button"
            aria-label="Tutup jendela PIN"
            class="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-900/90 hover:bg-pink-600 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition"
            @click="$emit('close')"
          >
            <X class="w-4 h-4" />
          </button>

          <form novalidate class="p-6 sm:p-7 space-y-5" @submit.prevent="handleSubmit">
            <div class="text-center space-y-2.5 pt-1">
              <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400/20 via-indigo-500/20 to-pink-500/20 border border-sky-400/35 flex items-center justify-center text-sky-300 mx-auto shadow-[0_0_24px_rgba(56,189,248,0.18)]">
                <Lock class="w-5 h-5" />
              </div>
              <div>
                <h3 class="font-display font-black text-lg text-white">
                  Akses Kelola CMS
                </h3>
                <p class="text-xs text-slate-400 mt-1">
                  Masukkan PIN tim untuk mengelola konten Portfolio TRIVÉA.
                </p>
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="footer-cms-pin" class="block text-[11px] font-mono uppercase tracking-wider text-slate-300">
                PIN Akses
              </label>
              <div class="relative">
                <input
                  id="footer-cms-pin"
                  ref="pinInputRef"
                  v-model="pin"
                  :type="showPin ? 'text' : 'password'"
                  autocomplete="off"
                  placeholder="Masukkan PIN..."
                  :class="[
                    'w-full h-[44px] pl-4 pr-11 rounded-xl bg-[#0b1126] border focus:outline-none focus:ring-1 text-sm text-white placeholder:text-slate-500 tracking-wider transition',
                    error
                      ? 'border-rose-500/75 ring-1 ring-rose-500/30 focus:border-rose-400 focus:ring-rose-400/40'
                      : 'border-slate-800 focus:border-sky-400/70 focus:ring-sky-400/40'
                  ]"
                  @input="error = ''"
                />
                <button
                  type="button"
                  :aria-label="showPin ? 'Sembunyikan PIN' : 'Tampilkan PIN'"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-300 transition"
                  @click="showPin = !showPin"
                >
                  <EyeOff v-if="showPin" class="w-4 h-4" />
                  <Eye v-else class="w-4 h-4" />
                </button>
              </div>
              <p v-if="error" class="flex items-center gap-1.5 text-[11px] text-rose-400 pt-0.5">
                <AlertCircle class="w-3.5 h-3.5 shrink-0" />
                <span>{{ error }}</span>
              </p>
            </div>

            <div class="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                class="px-4 py-2.5 rounded-xl bg-[#0b1126] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition"
                @click="$emit('close')"
              >
                Batal
              </button>
              <button
                type="submit"
                class="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 hover:brightness-110 active:scale-[0.98] text-xs font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition"
              >
                <Unlock class="w-3.5 h-3.5" />
                <span>Masuk ke CMS</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { X, Lock, Unlock, Eye, EyeOff, AlertCircle } from 'lucide-vue-next'
import { useCmsAuth } from '@/composables/useCmsAuth'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'unlocked'])

const { unlockCms } = useCmsAuth()
useBodyScrollLock(() => props.open)

const pin = ref('')
const showPin = ref(false)
const error = ref('')
const pinInputRef = ref(null)

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      pin.value = ''
      showPin.value = false
      error.value = ''
      await nextTick()
      pinInputRef.value?.focus()
    }
  }
)

function handleSubmit() {
  if (!pin.value.trim()) {
    error.value = 'PIN akses wajib diisi.'
    pinInputRef.value?.focus()
    return
  }

  const res = unlockCms(pin.value)
  if (!res.ok) {
    error.value = res.error
    pin.value = ''
    pinInputRef.value?.focus()
    return
  }

  emit('unlocked')
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.open) {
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
