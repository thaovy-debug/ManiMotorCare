<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { modalState } from '../store/modal.js';

const imgRef = ref(null);
const blurAmount = ref(15);

const openQuote = () => {
  modalState.isOpen = true;
};

const handleScroll = () => {
  if (!imgRef.value) return;
  const rect = imgRef.value.getBoundingClientRect();
  const imgCenterY = rect.top + rect.height / 2;
  const viewportCenterY = window.innerHeight / 2;
  const distance = Math.abs(imgCenterY - viewportCenterY);
  
  let calculatedBlur = (distance / 450) * 20;
  if (calculatedBlur > 20) calculatedBlur = 20;
  if (calculatedBlur < 0) calculatedBlur = 0;
  
  blurAmount.value = calculatedBlur;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.1 });

  // Only animate the labels and content, not the lines/titles
  document.querySelectorAll('.animate-me').forEach(el => observer.observe(el));
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const coreValues = [
  {
    title: "Your safety comes first",
    desc: "This is the space to describe the service and explain how your customers or clients can benefit from it. It's an opportunity to add a short description that includes relevant details, like pricing, duration, location and how to book the service."
  },
  {
    title: "Professional & reliable team of experts",
    desc: "This is the space to describe the service and explain how your customers or clients can benefit from it. It's an opportunity to add a short description that includes relevant details, like pricing, duration, location and how to book the service."
  },
  {
    title: "State of the art diagnostic equipment",
    desc: "This is the space to describe the service and explain how your customers or clients can benefit from it. It's an opportunity to add a short description that includes relevant details, like pricing, duration, location and how to book the service."
  },
  {
    title: "Personalised service with service record",
    desc: "This is the space to describe the service and explain how your customers or clients can benefit from it. It's an opportunity to add a short description that includes relevant details, like pricing, duration, location and how to book the service."
  },
  {
    title: "Impeccable customer service",
    desc: "This is the space to describe the service and explain how your customers or clients can benefit from it. It's an opportunity to add a short description that includes relevant details, like pricing, duration, location and how to book the service."
  }
];
</script>

<template>
  <div class="about-page">
    <!-- About Hero Section -->
    <section class="about-hero">
      <div class="container">
        <!-- Label animates -->
        <h3 class="section-label animate-me">About Us</h3>
        
        <!-- Lines and Main Title are FIXED/STATIC -->
        <hr class="thin-line" />
        <h2 class="main-title">
          EXPERT MECHANICS WHO HELP YOU<br />
          GET THE BEST OUT OF YOUR CAR
        </h2>
        <hr class="thin-line" />
        
        <!-- Row content animates -->
        <div class="expert-row animate-me">
          <div class="expert-text">
            <p>
              This is a space to share more about your business. Explain who's behind it, what it does and what this site has to offer. It's an opportunity to tell the story behind the business or describe a special service or product it offers. You can use this section to share your company's history or highlight a particular feature that sets it apart from competitors.
            </p>
            <p>
              Let the writing speak for itself. Keep a consistent tone and voice throughout the website to stay true to the brand image and give visitors a taste of the company's values and personality.
            </p>
          </div>
          <div class="expert-image-wrapper">
            <img 
              ref="imgRef"
              src="../assets/anhabout.png" 
              alt="Expert Mechanic"
              class="blur-img"
              :style="{ filter: `blur(${blurAmount}px)` }"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values Section -->
    <section class="core-values-section">
      <div class="container">
        <!-- Label animates -->
        <h3 class="section-label animate-me">Core Values</h3>
        
        <!-- Title is FIXED -->
        <hr class="thin-line" />
        <h2 class="main-title">THIS IS WHAT WE DO BEST</h2>
        
        <div class="values-grid">
          <div 
            v-for="(value, index) in coreValues" 
            :key="index"
            class="value-card animate-me"
          >
            <div class="content-box">
              <h4 class="value-title">{{ value.title }}</h4>
              <p class="value-desc">{{ value.desc }}</p>
            </div>
          </div>
          
          <div class="value-card quote-card animate-me">
            <div class="content-box">
              <button class="request-circle" @click="openQuote">Request a quote</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  background-color: #000;
  color: #fff;
  min-height: 100vh;
  padding-top: 100px;
}

.about-hero, .core-values-section {
  padding: 60px 4vw;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

.section-label {
  font-size: 2.2rem;
  font-weight: 400;
  margin-bottom: 25px;
  color: #fff;
  opacity: 0; /* Hidden initially for animation */
}
.section-label.is-visible {
  animation: fadeInUpSmall 1s forwards;
}

.thin-line {
  width: 100%;
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.4);
  margin: 0;
  opacity: 1; /* Fixed */
}

.main-title {
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 400;
  line-height: 1.2;
  margin: 45px 0;
  letter-spacing: -0.5px;
  color: #fff;
  opacity: 1; /* Fixed */
}

.expert-row {
  display: flex;
  gap: 8vw;
  margin-top: 60px;
  align-items: flex-start;
  opacity: 0;
}
.expert-row.is-visible {
  animation: fadeInUpStatic 1s 0.2s forwards;
}

.expert-text {
  flex: 1;
}
.expert-text p {
  font-size: clamp(1.2rem, 3.5vw, 2.2rem);
  line-height: 1.5;
  color: #fff;
  margin-bottom: 40px;
  font-weight: 400;
}

.expert-image-wrapper {
  flex: 1;
  height: 600px;
  overflow: hidden;
  background-color: #111;
}
.blur-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  will-change: filter;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  margin-top: 60px;
}

.value-card {
  padding: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(255, 255, 255, 0.3);
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  opacity: 0;
}
.value-card.is-visible {
  animation: fadeInUpStatic 1s forwards;
}

.value-card:nth-child(3n) {
  border-right: none;
}

.value-card:nth-last-child(-n+3) {
  border-bottom: none;
}

.content-box {
  padding: 80px 40px;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.value-title {
  color: #ff0000;
  font-size: 2rem;
  font-weight: 500;
  margin-bottom: 30px;
  line-height: 1.3;
  opacity: 0;
}
.value-card.is-visible .value-title {
  animation: fadeInDown 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s forwards;
}

.value-desc {
  color: #fff;
  font-size: 1.3rem;
  line-height: 1.6;
  font-weight: 400;
  opacity: 0;
}
.value-card.is-visible .value-desc {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.5s forwards;
}

.quote-card {
  align-items: center;
  justify-content: center;
}

.request-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 200px;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  border: 1px solid #fff;
  border-radius: 50%;
  color: #fff;
  text-decoration: none;
  font-size: 1.3rem;
  font-weight: 400;
  transition: all 0.3s ease;
  text-align: center;
  opacity: 0;
}
.quote-card.is-visible .request-circle {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.7s forwards;
}

@keyframes fadeInUpSmall {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(60px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-60px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUpStatic {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 1024px) {
  .values-grid { grid-template-columns: repeat(2, 1fr); }
  .value-card:nth-child(2n) { border-right: none; }
  .value-card:nth-last-child(-n+2) { border-bottom: none; }
  .expert-text p { font-size: 1.6rem; }
}

@media (max-width: 768px) {
  .about-hero, .core-values-section { padding: 40px 6vw; }
  .values-grid { grid-template-columns: 1fr; border-right: none; border-left: none; }
  .value-card { border-right: none; }
  .value-card:nth-last-child(1) { border-bottom: none; }
  .main-title { font-size: 2rem; }
  .expert-text p { font-size: 1.4rem; }
}
</style>
