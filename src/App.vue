<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import QuoteModal from './components/QuoteModal.vue'
</script>

<template>
  <div class="ad-banner">
    Built on <strong>WIX Harmony</strong>
  </div>
  <div class="app-layout">
    <Navbar />
    <main class="main-content">
      <RouterView />
    </main>
    <Footer />
    <QuoteModal />
  </div>
</template>

<style scoped>
.ad-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 40px;
  background-color: white;
  color: black;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  letter-spacing: 0.5px;
  z-index: 10000;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
.ad-banner strong {
  font-weight: bold;
  margin-left: 4px;
}
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding-top: 40px; /* Offset for the fixed banner */
}
.main-content {
  flex: 1;
}
</style>
