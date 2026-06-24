<script setup>
import { ref } from 'vue'
import { waLink } from '../config'

const faqs = [
  {
    q: 'Revisi tugas maksimal berapa kali?',
    a: 'Tergantung paket. Basic = 1x revisi, Pro = 3x revisi, dan Elite = revisi unlimited sampai tugas kamu ACC dosen. Revisi selama masih sesuai brief awal, gratis.',
  },
  {
    q: 'Range harga pembuatan aplikasi berapa?',
    a: 'Aplikasi sederhana (CRUD / landing page) mulai Rp150K–Rp500K. Aplikasi menengah (web app + database + auth) Rp500K–Rp2jt. Sistem kompleks / skripsi (mobile app, ML, multi-role) Rp2jt ke atas, harga final nego sesuai fitur.',
  },
  {
    q: 'Berapa lama tugas selesai?',
    a: 'Tugas kecil bisa < 24 jam. Project sedang 2–5 hari. Skripsi/aplikasi besar sesuai kesepakatan timeline. Ada opsi express kalau mepet deadline.',
  },
  {
    q: 'Apakah hasilnya bebas plagiat?',
    a: 'Ya. Coding ditulis dari nol, makalah original dengan sumber jelas, dan kami bisa kirim laporan cek plagiarisme kalau diminta.',
  },
  {
    q: 'Sistem pembayarannya gimana?',
    a: 'DP 50% di awal, sisanya setelah tugas selesai & kamu cek hasilnya. Transfer bank / e-wallet (DANA, OVO, GoPay). Aman dan transparan.',
  },
  {
    q: 'Data dan identitas saya aman?',
    a: 'Aman. Kami jaga kerahasiaan identitas, file, dan komunikasi. Tidak dibagikan ke pihak mana pun.',
  },
]

const active = ref(0)
function toggle(i) {
  active.value = active.value === i ? -1 : i
}
</script>

<template>
  <section id="faq" class="relative mx-auto max-w-3xl px-5 py-24">
    <div v-reveal class="mb-12 text-center">
      <p class="mb-2 font-mono text-sm text-hack-dim">// malu bertanya sesat dijalan </p>
      <h2 class="text-3xl font-bold text-emerald-50 sm:text-4xl">
        <span class="text-hack-green glow">?</span> FAQ
      </h2>
    </div>

    <div class="space-y-3">
      <div v-for="(f, i) in faqs" :key="i" v-reveal="{ delay: (i % 3) * 90 }"
        class="overflow-hidden rounded-lg border border-hack-green/20 bg-hack-panel transition hover:border-hack-green/50">
        <button @click="toggle(i)"
          class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
          <span class="font-medium text-emerald-50">
            <span class="mr-2 font-mono text-hack-green">{{ String(i + 1).padStart(2, '0') }}</span>{{ f.q }}
          </span>
          <svg :class="['shrink-0 text-hack-green transition-transform duration-300', active === i && 'rotate-45']"
            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 5v14M5 12h14" stroke-linecap="round" />
          </svg>
        </button>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          enter-from-class="max-h-0 opacity-0" enter-to-class="max-h-60 opacity-100"
          leave-active-class="transition-all duration-200 ease-in"
          leave-from-class="max-h-60 opacity-100" leave-to-class="max-h-0 opacity-0">
          <div v-show="active === i" class="overflow-hidden">
            <p class="border-t border-hack-green/10 px-5 py-4 text-sm leading-relaxed text-hack-dim">{{ f.a }}</p>
          </div>
        </transition>
      </div>
    </div>

    <p class="mt-10 text-center text-sm text-hack-dim">
      Masih ada pertanyaan?
      <a :href="waLink()" target="_blank" rel="noopener" class="text-hack-green underline hover:glow">Chat kami langsung →</a>
    </p>
  </section>
</template>
