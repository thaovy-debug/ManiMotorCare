<script setup>
import HeroGrid from '../components/HeroGrid.vue'
import AboutSection from '../components/AboutSection.vue'
import Testimonials from '../components/Testimonials.vue'
</script>

<template>
  <main class="home-container">
    <div class="hero-bg">
      <div class="overlay"></div>
      <HeroGrid />
    </div>
    <AboutSection />
    <Testimonials />
  </main>
</template>

<style scoped>
.home-container {
  width: 100%;
}
.hero-bg {
  position: relative;
  width: 100%;
  min-height: 100vh;
  /* Premium mechanic background image */
  background: url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1920&auto=format&fit=crop') center top/cover fixed;
}
.overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.65);
  z-index: 1;
}
</style>
