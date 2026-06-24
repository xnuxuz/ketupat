<script setup>
import { waLink } from '../config'

const plans = [
  {
    name: 'Basic',
    price: '50K',
    desc: 'Tugas kecil & cepat',
    features: ['Tugas coding 1 file', 'Soal latihan / PR', 'Revisi 1x', 'Penjelasan singkat', 'Selesai < 24 jam'],
    featured: false,
  },
  {
    name: 'Pro',
    price: '150K',
    desc: 'Project & tugas besar',
    features: ['Project multi-file', 'Web / app sederhana', 'Makalah + PPT', 'Revisi 3x', 'Penjelasan lengkap', 'Prioritas pengerjaan'],
    featured: true,
  },
  {
    name: 'Elite',
    price: 'Custom',
    desc: 'Skripsi & enterprise',
    features: ['Skripsi / TA full', 'Sistem kompleks', 'Riset & analisis data', 'Revisi unlimited', 'Bimbingan 1-on-1', 'Garansi sampai ACC'],
    featured: false,
  },
]
</script>

<template>
  <section id="pricelist" class="relative mx-auto max-w-6xl px-5 py-24">
    <div v-reveal class="mb-12 text-center">
      <p class="mb-2 font-mono text-sm text-hack-dim">// pilih paket</p>
      <h2 class="text-3xl font-bold text-emerald-50 sm:text-4xl">
        <span class="text-hack-green glow">$</span> ./pricelist.sh
      </h2>
      <p class="mt-3 text-hack-dim">Harga jelas di depan. Nego? Bisa, chat aja.</p>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <div v-for="(p, i) in plans" :key="p.name" v-reveal="{ delay: i * 120 }"
        :class="[
          'relative rounded-2xl border bg-hack-panel p-7 transition hover:-translate-y-1',
          p.featured ? 'border-hack-green pulse-border lg:scale-105' : 'border-hack-green/20 hover:border-hack-green/50',
        ]">
        <span v-if="p.featured"
          class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-hack-green px-3 py-1 text-xs font-bold text-hack-bg">
          PALING LARIS
        </span>

        <h3 class="text-lg font-bold tracking-wide text-hack-green-soft">{{ p.name }}</h3>
        <p class="text-sm text-hack-dim">{{ p.desc }}</p>

        <div class="mt-5 flex items-end gap-1">
          <span class="text-4xl font-bold text-emerald-50 glow">
            <span v-if="p.price !== 'Custom'" class="text-2xl align-top text-hack-dim">Rp</span>{{ p.price }}
          </span>
          <span v-if="p.price !== 'Custom'" class="mb-1 text-sm text-hack-dim">/tugas</span>
        </div>

        <ul class="mt-6 space-y-3 text-sm">
          <li v-for="f in p.features" :key="f" class="flex items-start gap-2 text-emerald-100/90">
            <svg class="mt-0.5 shrink-0 text-hack-green" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="3">
              <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            {{ f }}
          </li>
        </ul>

        <a :href="waLink()" target="_blank" rel="noopener"
          :class="[
            'mt-7 block rounded-lg px-5 py-3 text-center font-bold transition',
            p.featured
              ? 'bg-hack-green text-hack-bg hover:bg-hack-green-soft'
              : 'border border-hack-green/50 text-hack-green hover:bg-hack-green hover:text-hack-bg',
          ]">
          Pesan {{ p.name }}
        </a>
      </div>
    </div>
  </section>
</template>
