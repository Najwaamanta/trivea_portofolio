import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { TEAM_RECIPIENTS } from '@/composables/useGmailCompose'

export const useContactStore = defineStore('contact', () => {
  // Default: kosong agar user memilih sendiri 1, 2, atau 3 penerima
  const selectedRecipientIds = ref([])

  const isAllSelected = computed(
    () => selectedRecipientIds.value.length === TEAM_RECIPIENTS.length
  )

  const selectedRecipients = computed(() =>
    TEAM_RECIPIENTS.filter((r) => selectedRecipientIds.value.includes(r.id))
  )

  function isSelected(id) {
    return selectedRecipientIds.value.includes(id)
  }

  function toggleRecipient(id) {
    if (isSelected(id)) {
      selectedRecipientIds.value = selectedRecipientIds.value.filter((item) => item !== id)
    } else {
      selectedRecipientIds.value = [...selectedRecipientIds.value, id]
    }
  }

  function toggleSelectAll() {
    if (isAllSelected.value) {
      selectedRecipientIds.value = []
    } else {
      selectedRecipientIds.value = TEAM_RECIPIENTS.map((r) => r.id)
    }
  }

  function selectSingleRecipient(slugOrEmail) {
    if (!slugOrEmail) return
    const normalized = String(slugOrEmail).trim().toLowerCase()
    const match = TEAM_RECIPIENTS.find(
      (r) => r.id === normalized || r.email.toLowerCase() === normalized
    )
    if (match) {
      selectedRecipientIds.value = [match.id]
    }
  }

  function clearRecipients() {
    selectedRecipientIds.value = []
  }

  return {
    selectedRecipientIds,
    isAllSelected,
    selectedRecipients,
    isSelected,
    toggleRecipient,
    toggleSelectAll,
    selectSingleRecipient,
    clearRecipients
  }
})
