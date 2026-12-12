import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { TEAM_RECIPIENTS } from '@/composables/useGmailCompose'
import {
  isMockApiConfigured,
  fetchContactMessagesFromApi,
  createContactMessageInApi,
  deleteContactMessageInApi
} from '@/services/mockApi'

const LOCAL_MESSAGES_KEY = 'trivea_contact_messages_local_v1'

function loadLocalMessages() {
  try {
    const raw = localStorage.getItem(LOCAL_MESSAGES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveLocalMessages(list) {
  try {
    localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(list))
  } catch {
    // ignore storage errors
  }
}

export const useContactStore = defineStore('contact', () => {
  // Default: kosong agar user memilih sendiri 1, 2, atau 3 penerima
  const selectedRecipientIds = ref([])

  // MockAPI messages state (FR-15 & NFR-06)
  const messages = ref(loadLocalMessages())
  const isLoadingMessages = ref(false)
  const isSubmitting = ref(false)
  const fetchError = ref('')
  const submitError = ref('')
  const contactDataSource = ref('local') // 'mockapi' | 'local'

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

  async function fetchMessages() {
    fetchError.value = ''

    if (!isMockApiConfigured()) {
      messages.value = loadLocalMessages()
      contactDataSource.value = 'local'
      return { ok: false, source: 'local', reason: 'unconfigured' }
    }

    isLoadingMessages.value = true
    try {
      const list = await fetchContactMessagesFromApi()
      messages.value = list
      contactDataSource.value = 'mockapi'
      return { ok: true, source: 'mockapi', count: list.length }
    } catch (err) {
      fetchError.value =
        err?.message || 'Gagal memuat riwayat pesan dari MockAPI.'
      contactDataSource.value = 'local'
      messages.value = loadLocalMessages()
      return { ok: false, source: 'local', error: fetchError.value }
    } finally {
      isLoadingMessages.value = false
    }
  }

  async function submitContactMessage(payload) {
    isSubmitting.value = true
    submitError.value = ''

    try {
      if (isMockApiConfigured()) {
        const record = await createContactMessageInApi(payload)
        messages.value = [record, ...messages.value]
        contactDataSource.value = 'mockapi'
        return { ok: true, source: 'mockapi', record }
      }

      // Fallback lokal bila Base URL MockAPI belum diisi
      const localRecord = {
        id: `local-${Date.now()}`,
        name: String(payload.name || '').trim(),
        recipients: Array.isArray(payload.recipients) ? payload.recipients : [],
        recipientEmails: Array.isArray(payload.recipientEmails) ? payload.recipientEmails : [],
        subject: String(payload.subject || '').trim(),
        message: String(payload.message || '').trim(),
        channel: 'local-fallback',
        createdAt: new Date().toISOString()
      }
      messages.value = [localRecord, ...messages.value]
      saveLocalMessages(messages.value)
      contactDataSource.value = 'local'
      return { ok: true, source: 'local', record: localRecord }
    } catch (err) {
      const message =
        err?.message ||
        'Gagal mengirim pesan ke MockAPI. Periksa koneksi atau konfigurasi endpoint.'
      submitError.value = message
      return { ok: false, error: message }
    } finally {
      isSubmitting.value = false
    }
  }

  async function deleteMessage(id) {
    try {
      if (contactDataSource.value === 'mockapi' && isMockApiConfigured()) {
        await deleteContactMessageInApi(id)
      }
      messages.value = messages.value.filter((m) => m.id !== id)
      if (contactDataSource.value === 'local') {
        saveLocalMessages(messages.value)
      }
      return { ok: true }
    } catch (err) {
      fetchError.value = err?.message || 'Gagal menghapus pesan di MockAPI.'
      return { ok: false, error: fetchError.value }
    }
  }

  return {
    selectedRecipientIds,
    isAllSelected,
    selectedRecipients,
    isSelected,
    toggleRecipient,
    toggleSelectAll,
    selectSingleRecipient,
    clearRecipients,
    messages,
    isLoadingMessages,
    isSubmitting,
    fetchError,
    submitError,
    contactDataSource,
    fetchMessages,
    submitContactMessage,
    deleteMessage
  }
})
