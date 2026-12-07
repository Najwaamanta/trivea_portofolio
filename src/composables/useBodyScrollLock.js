import { watch, onBeforeUnmount } from 'vue'

let activeLocks = 0
let savedHtmlOverflow = ''
let savedBodyOverflow = ''
let savedBodyPaddingRight = ''

function lockScroll() {
  if (typeof window === 'undefined') return
  if (activeLocks === 0) {
    savedHtmlOverflow = document.documentElement.style.overflow
    savedBodyOverflow = document.body.style.overflow
    savedBodyPaddingRight = document.body.style.paddingRight

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
  }
  activeLocks += 1
}

function unlockScroll() {
  if (typeof window === 'undefined' || activeLocks === 0) return
  activeLocks -= 1
  if (activeLocks === 0) {
    document.documentElement.style.overflow = savedHtmlOverflow
    document.body.style.overflow = savedBodyOverflow
    document.body.style.paddingRight = savedBodyPaddingRight
  }
}

export function useBodyScrollLock(isLockedSource) {
  let currentlyLocked = false

  watch(
    isLockedSource,
    (shouldLock) => {
      const next = Boolean(shouldLock)
      if (next && !currentlyLocked) {
        lockScroll()
        currentlyLocked = true
      } else if (!next && currentlyLocked) {
        unlockScroll()
        currentlyLocked = false
      }
    },
    { immediate: true }
  )

  onBeforeUnmount(() => {
    if (currentlyLocked) {
      unlockScroll()
      currentlyLocked = false
    }
  })
}
