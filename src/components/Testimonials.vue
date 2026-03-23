<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const bannerRef = ref(null);
const blurAmount = ref(20);

const handleScroll = () => {
  if (!bannerRef.value) return;
  const rect = bannerRef.value.getBoundingClientRect();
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

  document.querySelectorAll('.animate-testimonial').forEach(el => observer.observe(el));
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const reviews = [
  {
    text: "This is the space to share a review from one of your business's clients or customers.",
    name: "Marie Katz"
  },
  {
    text: "This is the space to share a review from one of your business's clients or customers.",
    name: "Josh Barker"
  },
  {
    text: "This is the space to share a review from one of your business's clients or customers.",
    name: "Blake Darcy"
  }
];
</script>

<template>
  <section class="testimonials-section">
    <div class="testimonials-inner">
      <h3 class="section-label animate-testimonial">What Our Satisfied Clients Have to Say</h3>
      <hr class="thin-line" />
      
      <div class="testimonials-banner">
        <img 
          ref="bannerRef"
          src="../assets/anh2.png" 
          alt="High speed car tunnel"
          class="blur-img"
          :style="{ filter: `blur(${blurAmount}px)` }"
        />
      </div>

      <div class="reviews-grid">
        <div 
          v-for="(review, index) in reviews" 
          :key="index" 
          class="review-column animate-testimonial"
          :style="{ animationDelay: (0.2 + index * 0.2) + 's' }"
        >
          <p class="review-text">{{ review.text }}</p>
          <p class="review-name">{{ review.name }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials-section {
  background-color: #fff;
  padding: 80px 4vw 120px;
  width: 100%;
  box-sizing: border-box;
}

.testimonials-inner {
  width: 100%;
}

.section-label {
  font-size: 1.8rem;
  font-weight: 300;
  color: #000;
  margin-bottom: 25px;
  opacity: 0;
}
.section-label.is-visible {
  animation: fadeInUp 1s forwards;
}

.thin-line {
  width: 100%;
  border: none;
  border-top: 1px solid rgba(0, 0, 0, 0.2);
  margin: 0;
}

.testimonials-banner {
  width: 100%;
  height: 550px;
  overflow: hidden;
  margin-top: 50px;
  background-color: #eee;
}

.blur-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  will-change: filter;
  transition: transform 0.3s ease;
}

.reviews-grid {
  display: flex;
  width: 100%;
  border-left: 1px solid rgba(0,0,0,0.1);
  border-right: 1px solid rgba(0,0,0,0.1);
  border-bottom: 1px solid rgba(0,0,0,0.1);
}

.review-column {
  flex: 1;
  padding: 80px 40px;
  text-align: center;
  border-right: 1px solid rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
}
.review-column.is-visible {
  animation: fadeInUp 1s forwards;
}

.review-column:last-child {
  border-right: none;
}

.review-text {
  font-size: 1.4rem;
  line-height: 1.6;
  color: #000;
  margin-bottom: 40px;
  font-weight: 300;
  max-width: 280px;
}

.review-name {
  color: #ff0000;
  font-size: 1.6rem;
  font-weight: 400;
  margin: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1024px) {
  .reviews-grid {
    flex-direction: column;
    border-right: none;
  }
  .review-column {
    border-right: none;
    border-bottom: 1px solid rgba(0,0,0,0.1);
  }
}

@media (max-width: 768px) {
  .testimonials-banner {
    height: 350px;
  }
  .review-column {
    padding: 60px 20px;
  }
}
</style>
