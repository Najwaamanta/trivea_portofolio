<template>
  <footer class="border-t border-slate-900 bg-[#02040a] py-6 px-4 sm:px-8 text-xs text-slate-500 relative z-30">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <button
        type="button"
        title="Kelola CMS Portfolio"
        class="text-left hover:text-slate-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-sky-400/60 rounded-md"
        @click="handleOpenCms"
      >
        <BrandLogo compact show-motto />
      </button>
    </div>

    <CmsPinModal
      :open="isPinModalOpen"
      @close="isPinModalOpen = false"
      @unlocked="handleUnlocked"
    />
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BrandLogo from '@/components/ui/BrandLogo.vue'
import CmsPinModal from '@/components/cms/CmsPinModal.vue'
import { useCmsAuth } from '@/composables/useCmsAuth'

const router = useRouter()
const { isCmsUnlocked } = useCmsAuth()
const isPinModalOpen = ref(false)

function handleOpenCms() {
  if (isCmsUnlocked.value) {
    router.push('/cms')
    return
  }
  isPinModalOpen.value = true
}

function handleUnlocked() {
  isPinModalOpen.value = false
  router.push('/cms')
}
</script>
