// Scroll-reveal directive using IntersectionObserver.
// Usage: v-reveal  or  v-reveal="{ delay: 150 }"
export const reveal = {
  mounted(el, binding) {
    const delay = (binding.value && binding.value.delay) || 0
    el.classList.add('reveal-init')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.remove('reveal-init')
              el.classList.add('reveal-in')
            }, delay)
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.15 }
    )
    io.observe(el)
  },
}
