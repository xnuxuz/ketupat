import { ref, onMounted, onUnmounted } from 'vue'

// Cycles through phrases with a type/delete effect.
export function useTypewriter(phrases, { typeSpeed = 70, deleteSpeed = 35, hold = 1400 } = {}) {
  const text = ref('')
  let i = 0
  let char = 0
  let deleting = false
  let timer = null

  function tick() {
    const current = phrases[i]
    if (!deleting) {
      char++
      text.value = current.slice(0, char)
      if (char === current.length) {
        deleting = true
        timer = setTimeout(tick, hold)
        return
      }
      timer = setTimeout(tick, typeSpeed)
    } else {
      char--
      text.value = current.slice(0, char)
      if (char === 0) {
        deleting = false
        i = (i + 1) % phrases.length
      }
      timer = setTimeout(tick, deleting ? deleteSpeed : typeSpeed)
    }
  }

  onMounted(() => { timer = setTimeout(tick, 400) })
  onUnmounted(() => clearTimeout(timer))

  return { text }
}
