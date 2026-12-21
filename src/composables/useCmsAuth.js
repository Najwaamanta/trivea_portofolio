import { ref } from 'vue'

const SESSION_KEY = 'trivea_cms_unlocked_v1'
const CMS_PIN = String(import.meta.env.VITE_CMS_PIN || 'Trivea23')

function readInitialState() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

const isCmsUnlocked = ref(readInitialState())

export function useCmsAuth() {
  function verifyPin(input) {
    return String(input ?? '') === CMS_PIN
  }

  function unlockCms(input) {
    if (!verifyPin(input)) {
      return { ok: false, error: 'PIN salah. Silakan coba lagi.' }
    }
    isCmsUnlocked.value = true
    try {
      sessionStorage.setItem(SESSION_KEY, 'true')
    } catch {
      // ignore sessionStorage errors in private mode
    }
    return { ok: true }
  }

  function lockCms() {
    isCmsUnlocked.value = false
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch {
      // ignore sessionStorage errors
    }
  }

  return {
    isCmsUnlocked,
    unlockCms,
    lockCms
  }
}
