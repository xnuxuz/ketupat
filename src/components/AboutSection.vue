<script setup>
const stats = [
  { k: 'uptime', v: '99.9%' },
  { k: 'klien', v: '500+' },
  { k: 'on_time', v: '98%' },
]
const stack = ['Python', 'JavaScript', 'Java', 'C/C++', 'Vue/React', 'Laravel', 'SQL', 'ML/AI']
</script>

<template>
  <section id="about" class="relative mx-auto max-w-6xl px-5 py-24">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <!-- terminal card -->
      <div v-reveal class="rounded-xl border border-hack-green/30 bg-hack-panel font-mono text-sm shadow-[0_0_40px_-12px_rgba(34,197,94,0.4)]">
        <div class="flex items-center gap-2 border-b border-hack-green/20 px-4 py-3">
          <span class="h-3 w-3 rounded-full bg-red-500/70"></span>
          <span class="h-3 w-3 rounded-full bg-yellow-500/70"></span>
          <span class="h-3 w-3 rounded-full bg-hack-green"></span>
          <span class="ml-2 text-xs text-hack-dim">ketupat@about: ~</span>
        </div>
        <div class="space-y-1 p-5 leading-relaxed">
          <p><span class="text-hack-green">$</span> whoami</p>
          <p class="text-emerald-100/90">tim_ketupat — squad mahasiswa & freelancer coding</p>
          <p class="mt-3"><span class="text-hack-green">$</span> cat misi.txt</p>
          <p class="text-emerald-100/90">bantu mahasiswa lewat deadline tanpa stress.</p>
          <p class="text-emerald-100/90">cepat, rapi, bisa dijelasin ulang.</p>
          <p class="mt-3"><span class="text-hack-green">$</span> ls skill/</p>
          <p class="flex flex-wrap gap-2 pt-1">
            <span v-for="s in stack" :key="s"
              class="rounded border border-hack-green/30 px-2 py-0.5 text-xs text-hack-green-soft">{{ s }}</span>
          </p>
          <p class="mt-3"><span class="text-hack-green">$</span> <span class="cursor"></span></p>
        </div>
      </div>

      <!-- copy -->
      <div v-reveal="{ delay: 150 }">
        <p class="mb-2 font-mono text-sm text-hack-dim">// tentang kami</p>
        <h2 class="text-3xl font-bold text-emerald-50 sm:text-4xl">
          Kenapa pilih <span class="text-hack-green glow">KETUPAT</span>?
        </h2>
        <p class="mt-4 text-hack-dim">
          Kami tim mahasiswa & freelancer yang ngerti rasanya dikejar deadline.
          Tugas kamu dikerjain orang yang beneran paham materinya — bukan asal jadi.
          Hasil rapi, on time, dan kamu tetap bisa paham logikanya.
        </p>

        <ul class="mt-6 space-y-3 text-sm text-emerald-100/90">
          <li class="flex gap-2"><span class="text-hack-green">▹</span> Anti telat — deadline kamu, prioritas kami.</li>
          <li class="flex gap-2"><span class="text-hack-green">▹</span> Privasi aman — data & identitas dijaga.</li>
          <li class="flex gap-2"><span class="text-hack-green">▹</span> Garansi revisi sampai kamu puas.</li>
          <li class="flex gap-2"><span class="text-hack-green">▹</span> Penjelasan ulang biar kamu siap presentasi.</li>
        </ul>

        <div class="mt-8 grid grid-cols-3 gap-4">
          <div v-for="s in stats" :key="s.k" class="rounded-lg border border-hack-green/20 bg-hack-panel p-4 text-center">
            <p class="text-2xl font-bold text-hack-green glow">{{ s.v }}</p>
            <p class="font-mono text-xs text-hack-dim">{{ s.k }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
