<script setup>
import { onMounted } from 'vue';

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-me').forEach(el => observer.observe(el));
});
</script>

<template>
  <div class="tips-page">
    <div class="container">
      <!-- Label animates -->
      <h3 class="section-label animate-me">Blog</h3>
      
      <!-- Lines and Main Title are FIXED -->
      <hr class="thin-line" />
      <h2 class="main-title">MANI'S TIPS FOR A SMOOTH RIDE</h2>
      <hr class="thin-line" />

      <!-- Placeholder content animates -->
      <div class="placeholder-content animate-me">
        <h4 class="check-back-title">Check back soon</h4>
        <p class="check-back-desc">Once posts are published, you'll see them here.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tips-page {
  background-color: #000;
  color: #fff;
  min-height: 80vh;
  padding-top: 120px;
  padding-bottom: 100px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 4vw;
}

.section-label {
  font-size: 2.2rem;
  font-weight: 300;
  margin-bottom: 25px;
  color: #fff;
  opacity: 0;
}
.section-label.is-visible {
  animation: fadeInUpSmall 1s forwards;
}

.thin-line {
  width: 100%;
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  margin: 0;
  opacity: 1; /* FIXED */
}

.main-title {
  font-size: clamp(2.2rem, 7vw, 3.5rem);
  font-weight: 400;
  line-height: 1.2;
  margin: 50px 0;
  letter-spacing: -0.5px;
  opacity: 1; /* FIXED */
}

.placeholder-content {
  margin-top: 15vh;
  text-align: center;
  opacity: 0;
}
.placeholder-content.is-visible {
  animation: fadeInUpSmall 1s 0.2s forwards;
}

.check-back-title {
  font-size: 2.5rem;
  font-weight: 400;
  margin-bottom: 20px;
  color: #fff;
}

.check-back-desc {
  font-size: 1.4rem;
  color: #fff;
  font-weight: 300;
}

@keyframes fadeInUpSmall {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .main-title {
    font-size: 2.2rem;
  }
  .check-back-title {
    font-size: 1.8rem;
  }
}
</style>
