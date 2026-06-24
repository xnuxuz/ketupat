<script setup>
import TheHeader from './components/TheHeader.vue'
import HeroSection from './components/HeroSection.vue'
import TestimonySection from './components/TestimonySection.vue'
import PricelistSection from './components/PricelistSection.vue'
import FaqSection from './components/FaqSection.vue'
import AboutSection from './components/AboutSection.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <div class="scanlines min-h-screen bg-hack-bg">
    <TheHeader />
    <main>
      <HeroSection />
      <TestimonySection />
      <PricelistSection />
      <FaqSection />
      <AboutSection />
    </main>
    <TheFooter />
  </div>
</template>
