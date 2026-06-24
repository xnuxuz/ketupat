<script setup>
import { waLink } from '../config'
import { useTypewriter } from '../composables/useTypewriter'
import MatrixRain from './MatrixRain.vue'
import CoderSvg from './CoderSvg.vue'

const { text } = useTypewriter(
  ['Tugas coding?', 'Makalah numpuk?', 'Deadline mepet?', 'Skripsi mandek?'],
  { typeSpeed: 75, deleteSpeed: 35, hold: 1300 }
)

const waIcon = true
</script>

<template>
  <section id="hero" class="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
    <MatrixRain />
    <div class="absolute inset-0 bg-gradient-to-b from-hack-bg/40 via-hack-bg/70 to-hack-bg"></div>

    <div class="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
      <!-- left: copy -->
      <div>
        <p class="mb-4 inline-flex items-center gap-2 rounded-full border border-hack-green/30 bg-hack-panel px-3 py-1 text-xs text-hack-green-soft">
          <span class="h-2 w-2 animate-pulse rounded-full bg-hack-green"></span>
          ONLINE
        </p>

        <h1 class="text-4xl font-bold leading-tight text-emerald-50 sm:text-5xl lg:text-6xl">
          <span class="text-hack-green glow text-md">
            <span class="font-semibold text-hack-green-soft">KE</span>RJAIN
            <span class="font-semibold text-hack-green-soft">TU</span>GAS
            CE<span class="font-semibold text-hack-green-soft">PAT</span>
        </span><br />
        </h1>

        <p class="mt-5 max-w-md text-base text-hack-dim sm:text-lg">
          <span class="cursor text-hack-green-soft text-md">{{ text }}</span>
          <br />
          Coding, makalah, project mahasiswa — beres tanpa drama, anti telat.
        </p>
        

        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a :href="waLink()" target="_blank" rel="noopener"
            class="pulse-border group inline-flex items-center gap-2 rounded-lg bg-hack-green px-6 py-3 font-bold text-hack-bg transition hover:bg-hack-green-soft">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.9c0 1.76.46 3.45 1.34 4.95L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.16 8.16 0 0 1-1.26-4.38c0-4.53 3.7-8.22 8.23-8.22 2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.53-3.7 8.22-8.27 8.22zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.38-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/>
            </svg>
            Chat WhatsApp
          </a>
          <a href="#pricelist"
            class="rounded-lg border border-hack-green/40 px-6 py-3 font-medium text-hack-green-soft transition hover:border-hack-green hover:glow">
            Lihat Harga →
          </a>
        </div>

        <div class="mt-10 flex gap-8 text-sm">
          <div>
            <p class="text-2xl font-bold text-hack-green glow">500+</p>
            <p class="text-hack-dim">Tugas selesai</p>
          </div>
          <div>
            <p class="text-2xl font-bold text-hack-green glow">4.9★</p>
            <p class="text-hack-dim">Rating klien</p>
          </div>
          <div>
            <p class="text-2xl font-bold text-hack-green glow">&lt; 24j</p>
            <p class="text-hack-dim">Respon cepat</p>
          </div>
        </div>
      </div>

      <!-- right: SVG -->
      <div class="float relative">
        <div class="absolute inset-0 -z-10 rounded-full bg-hack-green/10 blur-3xl"></div>
        <CoderSvg />
      </div>
    </div>
  </section>
</template>
