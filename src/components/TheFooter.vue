<script setup>
import { waLink, igLink, INSTAGRAM_HANDLE } from '../config'

const year = 2026
const nav = [
  { href: '#hero', label: 'Home' },
  { href: '#testimony', label: 'Testimoni' },
  { href: '#pricelist', label: 'Harga' },
  { href: '#faq', label: 'FAQ' },
  { href: '#about', label: 'Tentang' },
]
</script>

<template>
  <footer class="border-t border-hack-green/20 bg-hack-panel/40">
    <div class="mx-auto max-w-6xl px-5 py-14">
      <div class="grid gap-10 md:grid-cols-3">
        <div>
          <p class="glitch text-lg font-bold tracking-widest text-hack-green glow">
            <span class="text-hack-green-soft">&gt;_</span>KETUPAT
          </p>
          <p class="mt-3 max-w-xs text-sm text-hack-dim">
            Kerjain tugas cepat. Partner ngoding & tugas mahasiswa, anti deadline drama.
          </p>
        </div>

        <div>
          <p class="mb-3 font-mono text-sm text-hack-green-soft">// navigasi</p>
          <ul class="space-y-2 text-sm">
            <li v-for="n in nav" :key="n.href">
              <a :href="n.href" class="text-hack-dim transition hover:text-hack-green-soft">{{ n.label }}</a>
            </li>
          </ul>
        </div>

        <div>
          <p class="mb-3 font-mono text-sm text-hack-green-soft">// kontak</p>
          <div class="flex flex-col gap-3">
            <a :href="waLink()" target="_blank" rel="noopener"
              class="inline-flex items-center gap-2 rounded-lg border border-hack-green/50 px-4 py-2 text-sm text-hack-green transition hover:bg-hack-green hover:text-hack-bg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.9c0 1.76.46 3.45 1.34 4.95L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm4.52 11.86c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.38-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/>
              </svg>
              WhatsApp kami
            </a>
            <a :href="igLink()" target="_blank" rel="noopener"
              class="inline-flex items-center gap-2 rounded-lg border border-hack-green/50 px-4 py-2 text-sm text-hack-green transition hover:bg-hack-green hover:text-hack-bg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              @{{ INSTAGRAM_HANDLE }}
            </a>
          </div>
          <p class="mt-4 font-mono text-xs text-hack-dim">status: <span class="text-hack-green">● online</span></p>
        </div>
      </div>

      <div class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-hack-green/10 pt-6 text-xs text-hack-dim sm:flex-row">
        <p>© {{ year }} KETUPAT. All rights reserved.</p>
        <p class="font-mono">Made with <span class="text-hack-green">&lt;/&gt;</span> &amp; ☕ by tim KETUPAT</p>
      </div>
    </div>
  </footer>
</template>
