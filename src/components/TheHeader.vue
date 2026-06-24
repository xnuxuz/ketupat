<script setup>
import { ref } from 'vue'
import { waLink } from '../config'

const open = ref(false)
const links = [
  { href: '#hero', label: 'Home' },
  { href: '#testimony', label: 'Testimoni' },
  { href: '#pricelist', label: 'Harga' },
  { href: '#about', label: 'Tentang' },
]
</script>

<template>
  <header class="fixed top-0 z-40 w-full border-b border-hack-green/20 bg-hack-bg/80 backdrop-blur">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
      <a href="#hero" class="glitch text-lg font-bold tracking-widest text-hack-green glow">
        <span class="text-hack-green-soft">&gt;_</span>KETUPAT
      </a>

      <ul class="hidden items-center gap-8 text-sm md:flex">
        <li v-for="l in links" :key="l.href">
          <a :href="l.href" class="text-hack-dim transition hover:text-hack-green-soft hover:glow">
            {{ l.label }}
          </a>
        </li>
        <li>
          <a :href="waLink()" target="_blank" rel="noopener"
            class="rounded border border-hack-green/60 px-4 py-1.5 text-hack-green transition hover:bg-hack-green hover:text-hack-bg">
            Pesan
          </a>
        </li>
      </ul>

      <button class="text-hack-green md:hidden" @click="open = !open" aria-label="menu">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          <path v-else d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
        </svg>
      </button>
    </nav>

    <transition
      enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150" leave-to-class="opacity-0 -translate-y-2">
      <ul v-if="open" class="flex flex-col gap-1 border-t border-hack-green/20 px-5 py-3 text-sm md:hidden">
        <li v-for="l in links" :key="l.href">
          <a :href="l.href" @click="open = false"
            class="block py-2 text-hack-dim hover:text-hack-green-soft">{{ l.label }}</a>
        </li>
        <li>
          <a :href="waLink()" target="_blank" rel="noopener" @click="open = false"
            class="mt-1 block rounded border border-hack-green/60 px-4 py-2 text-center text-hack-green hover:bg-hack-green hover:text-hack-bg">
            Pesan via WhatsApp
          </a>
        </li>
      </ul>
    </transition>
  </header>
</template>
