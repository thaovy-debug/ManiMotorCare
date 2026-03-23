<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const imgRef = ref(null);
const blurAmount = ref(15);

const handleScroll = () => {
  if (!imgRef.value) return;
  const rect = imgRef.value.getBoundingClientRect();
  const imgCenterY = rect.top + rect.height / 2;
  const viewportCenterY = window.innerHeight / 2;
  const distance = Math.abs(imgCenterY - viewportCenterY);
  
  let calculatedBlur = (distance / 400) * 20;
  if (calculatedBlur > 20) calculatedBlur = 20;
  if (calculatedBlur < 0) calculatedBlur = 0;
  
  blurAmount.value = calculatedBlur;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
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

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <section id="about" class="about-section">
    <div class="about-inner">
      <h3 class="about-label animate-on-scroll">About Mani's Auto Service</h3>
      <hr class="thin-line" />
      <h2 class="about-headline animate-on-scroll">
        WE PROVIDE THE BEST<br />
        SERVICE FOR OVER 20 YEARS
      </h2>
      <hr class="thin-line bottom-line" />

      <div class="details-row">
        <div class="details-text animate-on-scroll">
          <p>
            This is the space to introduce the story of your business. Tell
            visitors how it got started. It's an opportunity for you to describe
            a special service or product it offers. You can use this section to
            share your company's history or highlight a particular feature that
            sets it apart from competitors.
          </p>
          <a href="#read-more" class="btn-circle-outline">Read More</a>
        </div>

        <div class="details-image-wrapper">
          <img
            ref="imgRef"
            src="../assets/anh1.png"
            alt="Auto Service Technology"
            class="dynamic-blur-img"
            :style="{ filter: `blur(${blurAmount}px)` }"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  width: 100%;
  background-color: #fff;
  padding: 120px 4vw;
  box-sizing: border-box;
}

.about-inner {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.about-label {
  font-size: 1.8rem;
  font-weight: 300;
  color: #000;
  margin: 0;
  margin-bottom: 25px;
  letter-spacing: 0.5px;
  opacity: 0;
}
.about-label.is-visible {
  animation: fadeInUp 1s forwards;
}

.thin-line {
  width: 100%;
  border: none;
  border-top: 1px solid rgba(0, 0, 0, 0.25);
  margin: 0;
}

.about-headline {
  font-size: 2.8rem;
  font-weight: 400;
  color: #000;
  line-height: 1.25;
  margin: 45px 0;
  letter-spacing: -1px;
  opacity: 0;
}
.about-headline.is-visible {
  animation: fadeInUp 1s 0.2s forwards;
}

.bottom-line {
  margin-top: 0;
  margin-bottom: 60px;
}

.details-row {
  display: flex;
  width: 100%;
  gap: 5vw;
  align-items: flex-start;
  margin-top: 30px;
}

.details-text {
  flex: 0 0 35%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  opacity: 0;
}
.details-text.is-visible {
  animation: fadeInUp 1s 0.4s forwards;
}

.details-text p {
  font-size: 1.6rem;
  line-height: 1.7;
  color: #000;
  margin-top: 0;
  margin-bottom: 60px;
  font-weight: 400;
}

.btn-circle-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.4);
  color: #000;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: 300;
  transition: all 0.3s ease;
}

.btn-circle-outline:hover {
  background: #000;
  color: #fff;
  border-color: #000;
}

.details-image-wrapper {
  flex: 1;
  height: 800px;
  overflow: hidden;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.dynamic-blur-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  will-change: filter;
  transition: transform 0.3s ease;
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
  .details-row {
    flex-direction: column;
  }
  .details-text {
    flex: 1;
    width: 100%;
    margin-bottom: 40px;
  }
  .details-image-wrapper {
    width: 100%;
    height: 100%;
  }
  .about-headline {
    font-size: 2.4rem;
  }
}

@media (max-width: 768px) {
  .about-section {
    padding: 80px 20px;
  }
  .about-label {
    font-size: 1.2rem;
  }
  .about-headline {
    font-size: 1.8rem;
    margin: 30px 0;
  }
  .btn-circle-outline {
    width: 110px;
    height: 110px;
    font-size: 0.9rem;
  }
  .details-image-wrapper {
    height: 450px;
  }
}
</style>
