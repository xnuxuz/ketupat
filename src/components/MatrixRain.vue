<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const canvas = ref(null)
let raf = null
let cleanup = null

onMounted(() => {
  const c = canvas.value
  const ctx = c.getContext('2d')
  const chars = '01アイウ｛｝<>/=+*KETUPAT$#%&'.split('')
  let cols, drops, fontSize

  function resize() {
    c.width = c.offsetWidth
    c.height = c.offsetHeight
    fontSize = c.width < 640 ? 12 : 16
    cols = Math.floor(c.width / fontSize)
    drops = Array(cols).fill(1)
  }
  resize()
  window.addEventListener('resize', resize)

  function draw() {
    ctx.fillStyle = 'rgba(5, 10, 5, 0.08)'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.fillStyle = '#22c55e'
    ctx.font = `${fontSize}px monospace`
    for (let i = 0; i < drops.length; i++) {
      const txt = chars[Math.floor(Math.random() * chars.length)]
      ctx.fillText(txt, i * fontSize, drops[i] * fontSize)
      if (drops[i] * fontSize > c.height && Math.random() > 0.975) drops[i] = 0
      drops[i]++
    }
    raf = requestAnimationFrame(draw)
  }
  draw()

  cleanup = () => {
    window.removeEventListener('resize', resize)
    cancelAnimationFrame(raf)
  }
})

onUnmounted(() => cleanup && cleanup())
</script>

<template>
  <canvas ref="canvas" class="absolute inset-0 h-full w-full opacity-20"></canvas>
</template>
