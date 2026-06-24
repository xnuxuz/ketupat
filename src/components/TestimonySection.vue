<script setup>
const items = [
  { name: 'Rafi — Teknik Informatika', text: 'Tugas algoritma gue beres semalam. Kodenya rapi, ada komentarnya, dijelasin juga. Mantap!', tag: 'Coding' },
  { name: 'Dinda — Sistem Informasi', text: 'Web project UAS dikerjain cepet banget, fitur lengkap. Dosen sampe muji. Recommended.', tag: 'Web' },
  { name: 'Bagas — Ilmu Komputer', text: 'Skripsi bab machine learning dibantu dari preprocessing sampe evaluasi. Worth it parah.', tag: 'Skripsi' },
  { name: 'Sinta — Manajemen', text: 'Makalah 15 halaman + PPT jadi sehari. Bebas plagiat, sumbernya jelas. Makasih KETUPAT!', tag: 'Makalah' },
  { name: 'Yoga — Teknik Elektro', text: 'Bug di project mikrokontroler gue dibenerin remote. Fast respon, sabar jelasinnya.', tag: 'Debug' },
  { name: 'Mega — DKV', text: 'Landing page portofolio gue dibikinin keren, responsive di HP. Harganya masuk akal.', tag: 'Web' },
]
</script>

<template>
  <section id="testimony" class="relative mx-auto max-w-6xl px-5 py-24">
    <div v-reveal class="mb-12 text-center">
      <p class="mb-2 font-mono text-sm text-hack-dim">// apa kata mereka</p>
      <h2 class="text-3xl font-bold text-emerald-50 sm:text-4xl">
        <span class="text-hack-green glow">$</span> cat testimoni.log
      </h2>
    </div>

    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="(t, i) in items" :key="t.name" v-reveal="{ delay: (i % 3) * 120 }"
        class="group rounded-xl border border-hack-green/20 bg-hack-panel p-6 transition hover:-translate-y-1 hover:border-hack-green/60 hover:shadow-[0_0_30px_-8px_rgba(34,197,94,0.4)]">
        <div class="mb-4 flex items-center justify-between">
          <span class="rounded border border-hack-green/30 px-2 py-0.5 text-xs text-hack-green-soft">#{{ t.tag }}</span>
          <span class="text-hack-green">★★★★★</span>
        </div>
        <p class="text-sm leading-relaxed text-emerald-100/90">"{{ t.text }}"</p>
        <p class="mt-5 border-t border-hack-green/10 pt-4 text-sm font-semibold text-hack-green">{{ t.name }}</p>
      </article>
    </div>
  </section>
</template>
