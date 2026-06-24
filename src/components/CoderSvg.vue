<script setup>
// SVG ilustrasi mahasiswa ngerjain tugas coding (hacker theme).
</script>

<template>
  <svg viewBox="0 0 480 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
    <!-- glow backdrop -->
    <ellipse cx="240" cy="340" rx="180" ry="26" fill="#22c55e" opacity="0.12" />
    <circle cx="240" cy="180" r="160" fill="#22c55e" opacity="0.04" />

    <!-- desk -->
    <rect x="60" y="318" width="360" height="10" rx="4" fill="#15803d" opacity="0.6" />

    <!-- monitor -->
    <rect x="150" y="120" width="220" height="150" rx="10" fill="#0a140a" stroke="#22c55e" stroke-width="2.5" />
    <rect x="162" y="132" width="196" height="118" rx="4" fill="#050a05" />
    <!-- code lines on screen -->
    <rect x="174" y="146" width="60" height="6" rx="3" fill="#22c55e">
      <animate attributeName="width" values="60;110;60" dur="3s" repeatCount="indefinite" />
    </rect>
    <rect x="174" y="160" width="100" height="6" rx="3" fill="#4ade80" opacity="0.8" />
    <rect x="190" y="174" width="80" height="6" rx="3" fill="#15803d" />
    <rect x="190" y="188" width="120" height="6" rx="3" fill="#22c55e" opacity="0.7">
      <animate attributeName="width" values="120;70;120" dur="2.4s" repeatCount="indefinite" />
    </rect>
    <rect x="174" y="202" width="50" height="6" rx="3" fill="#4ade80" opacity="0.6" />
    <rect x="174" y="216" width="90" height="6" rx="3" fill="#22c55e" opacity="0.5" />
    <!-- terminal cursor -->
    <rect x="270" y="216" width="8" height="8" fill="#22c55e">
      <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
    </rect>
    <!-- monitor stand -->
    <rect x="252" y="270" width="16" height="26" fill="#15803d" />
    <rect x="226" y="296" width="68" height="8" rx="4" fill="#15803d" />

    <!-- student head -->
    <circle cx="150" cy="232" r="26" fill="#0a140a" stroke="#22c55e" stroke-width="2.5" />
    <!-- hoodie -->
    <path d="M104 318c0-34 22-58 46-58s46 24 46 58z" fill="#0a140a" stroke="#22c55e" stroke-width="2.5" />
    <path d="M124 262c8 10 44 10 52 0" stroke="#22c55e" stroke-width="2" fill="none" opacity="0.6" />
    <!-- face glow from screen -->
    <circle cx="160" cy="234" r="4" fill="#4ade80">
      <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="140" cy="234" r="4" fill="#4ade80">
      <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
    </circle>

    <!-- arm to keyboard -->
    <path d="M168 300c20 6 40 6 60 10" stroke="#22c55e" stroke-width="6" stroke-linecap="round" opacity="0.7" />
    <!-- keyboard -->
    <rect x="210" y="306" width="120" height="20" rx="4" fill="#0a140a" stroke="#22c55e" stroke-width="2" />
    <rect x="218" y="312" width="104" height="3" rx="1.5" fill="#15803d" />

    <!-- coffee mug -->
    <rect x="356" y="290" width="26" height="30" rx="4" fill="#0a140a" stroke="#22c55e" stroke-width="2" />
    <path d="M382 296h8a6 6 0 0 1 0 12h-8" stroke="#22c55e" stroke-width="2" fill="none" />
    <path d="M363 284c0-6 4-6 4-12M373 284c0-6 4-6 4-12" stroke="#4ade80" stroke-width="2" stroke-linecap="round" opacity="0.6">
      <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.5s" repeatCount="indefinite" />
    </path>

    <!-- floating brackets -->
    <text x="400" y="150" font-family="monospace" font-size="34" fill="#22c55e" opacity="0.5">&lt;/&gt;</text>
    <text x="70" y="130" font-family="monospace" font-size="26" fill="#4ade80" opacity="0.4">{ }</text>
  </svg>
</template>
