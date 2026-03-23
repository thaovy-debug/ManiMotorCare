<script setup>
import { onMounted } from 'vue';
import ServiceIcon from './ServiceIcon.vue';

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    threshold: 0.15
  });

  document.querySelectorAll('.grid-item').forEach((el) => {
    observer.observe(el);
  });
});
</script>

<template>
  <div class="hero-grid-wrapper">
    <div class="hero-grid">
      <!-- HERO TEXT: Spans Row 1-2, Col 1-2 -->
      <div class="grid-item hero-text-box">
        <h1 class="hero-title">
          COMPLETE<br />
          COMPUTERIZED AUTO<br />
          SERVICE & MAINTENANCE
        </h1>
        <p class="hero-subtitle">Costumer Satisfaction Guaranteed</p>
        <div class="btn-wrap">
          <a href="#contact" class="btn-circle-large">Contact Us</a>
        </div>
      </div>

      <!-- SPACER -->
      <div class="grid-item right-spacer"></div>

      <!-- SERVICES TITLE -->
      <div class="grid-item services-header dark-box">
        <h3>Our Services</h3>
      </div>

      <!-- CAR BATTERY -->
      <div class="grid-item dark-box center-box">
        <div class="icon-wrap-anim">
          <ServiceIcon name="battery" size="140" />
        </div>
        <h4 class="text-wrap-anim">Car Battery Repair<br />& Replacement</h4>
      </div>

      <!-- TIRES -->
      <div class="grid-item dark-box center-box">
        <div class="icon-wrap-anim">
          <ServiceIcon name="tires" size="140" />
        </div>
        <h4 class="text-wrap-anim">Tires Repair<br />& Replacement</h4>
      </div>

      <!-- COOLING -->
      <div class="grid-item dark-box center-box">
        <div class="icon-wrap-anim">
          <ServiceIcon name="cooling" size="140" />
        </div>
        <h4 class="text-wrap-anim">Cooling System<br />Repair</h4>
      </div>

      <!-- WIDE TEXT BOX -->
      <div class="grid-item dark-box wide-content-box">
        <h4 class="wide-title">
          PROVIDING THE<br />HIGHEST QUALITY<br />CAR CARE SERVICES
        </h4>
        <router-link to="/services" class="btn-circle-small">Read More</router-link>
      </div>

      <!-- ROW 4 -->
      <div class="grid-item dark-box center-box border-bottom">
        <div class="icon-wrap-anim">
          <ServiceIcon name="brake" size="140" />
        </div>
        <h4 class="text-wrap-anim">Brake System<br />Repair</h4>
      </div>
      <div class="grid-item dark-box center-box border-bottom">
        <div class="icon-wrap-anim">
          <ServiceIcon name="diesel" size="140" />
        </div>
        <h4 class="text-wrap-anim">Diesel Engine<br />Repair</h4>
      </div>
      <div class="grid-item dark-box center-box border-bottom">
        <div class="icon-wrap-anim">
          <ServiceIcon name="wheel" size="140" />
        </div>
        <h4 class="text-wrap-anim">Wheel<br />Alignment</h4>
      </div>
      <div class="grid-item dark-box center-box border-bottom">
        <div class="icon-wrap-anim">
          <ServiceIcon name="transmission" size="140" />
        </div>
        <h4 class="text-wrap-anim">Transmission<br />System Repair</h4>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero-grid-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 80px 4vw 100px;
}

.hero-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: min-content;
}

.grid-item {
  box-sizing: border-box;
}

.dark-box {
  background-color: #000;
  outline: 1px solid rgba(255, 255, 255, 0.25);
  outline-offset: -1px;
}

.border-bottom {
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
}

.right-spacer {
  grid-column: 3 / 5;
  grid-row: 1 / 2;
  height: 750px;
}

.hero-text-box {
  grid-column: 1 / 3;
  grid-row: 1 / 4;
  padding: 30px 10px 0 4vw;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
}

.services-header {
  grid-column: 3 / 5;
  grid-row: 2 / 3;
  padding: 20px 40px;
  height: 100px;
  display: flex;
  align-items: center;
}
.services-header h3 {
  font-size: 2.2rem;
  color: #fff;
  font-weight: 400;
  margin: 0;
  opacity: 0;
}
.services-header.is-visible h3 {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.1s forwards;
}

.center-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 100px 30px;
  color: #fff;
  min-height: 450px;
}

/* Animations for icons and text */
.icon-wrap-anim {
  width: 140px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
}
.center-box.is-visible .icon-wrap-anim {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.text-wrap-anim {
  font-size: 1.7rem;
  font-weight: 300;
  margin-top: 40px;
  line-height: 1.5;
  color: #fff;
  opacity: 0;
}
.center-box.is-visible .text-wrap-anim {
  animation: fadeInDown 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s forwards;
}

.wide-content-box {
  grid-column: 2 / 5;
  grid-row: 4 / 5;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 60px 100px;
  min-height: 450px;
}
.wide-title {
  font-size: 2.8rem;
  font-weight: 300;
  color: #fff;
  line-height: 1.5;
  letter-spacing: 0.5px;
  margin: 0;
  opacity: 0;
}
.wide-content-box.is-visible .wide-title {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s forwards;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(60px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-60px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero-title {
  font-size: clamp(2.5rem, 8vw, 5.5rem);
  font-weight: 400;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 25px;
  margin-top: 0;
  opacity: 0;
}
.hero-text-box.is-visible .hero-title {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}
.hero-subtitle {
  font-size: clamp(1.2rem, 3vw, 1.8rem);
  color: #fff;
  margin-bottom: 70px;
  font-weight: 300;
  opacity: 0;
}
.hero-text-box.is-visible .hero-subtitle {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s forwards;
}

.btn-wrap {
  margin-top: 10px;
  opacity: 0;
}
.hero-text-box.is-visible .btn-wrap {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s forwards;
}
.btn-circle-large {
  width: 220px;
  height: 220px;
  border: 1px solid rgba(255,255,255,0.7);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  font-size: 1.4rem;
  font-weight: 300;
  transition: 0.3s;
}
.btn-circle-large:hover {
  background: white;
  color: #000;
}
.btn-circle-small {
  width: 170px;
  height: 170px;
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: 300;
  transition: 0.3s;
  flex-shrink: 0;
  opacity: 0;
}
.wide-content-box.is-visible .btn-circle-small {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s forwards;
}
.btn-circle-small:hover {
  background: white;
  color: #000;
}

@media (max-width: 1200px) {
  .hero-grid { grid-template-columns: repeat(2, 1fr); }
  .hero-text-box { grid-column: 1 / 3; padding: 40px 4vw; }
  .right-spacer { display: none; }
  .services-header { grid-column: 1 / 3; justify-content: center; }
  .wide-content-box { grid-column: 1 / 3; padding: 60px 40px; }
  .hero-title { font-size: clamp(3rem, 6vw, 4.5rem); }
}

@media (max-width: 768px) {
  .hero-grid-wrapper {
    padding: 0;
  }
  .hero-grid { 
    display: flex;
    flex-wrap: wrap;
  }

  .right-spacer { 
    display: none; 
  }

  .hero-text-box {
    flex: 0 0 100%;
    padding: 80px 20px 60px;
    align-items: flex-start;
    text-align: left;
    min-height: 80vh;
    justify-content: center;
    box-sizing: border-box;
  }

  .services-header {
    flex: 0 0 100%;
    padding: 20px;
    height: auto;
    background-color: #000;
    box-sizing: border-box;
  }

  /* Specific layout for services */
  .center-box {
    flex: 0 0 50%;
    padding: 40px 10px;
    min-height: 280px;
    box-sizing: border-box;
  }

  /* Full width items to create the alternating layout */
  .center-box:nth-of-type(3),
  .center-box:nth-of-type(6),
  .wide-content-box {
    flex: 0 0 100%;
  }

  .wide-content-box {
    padding: 60px 20px;
    flex-direction: column;
    text-align: center;
    gap: 30px;
    min-height: auto;
  }

  .hero-title { 
    font-size: clamp(2.5rem, 10vw, 3.5rem); 
    white-space: normal;
  }
  
  .btn-circle-large {
    width: 150px;
    height: 150px;
  }
  .btn-wrap {
    justify-content: flex-start;
  }

  .text-wrap-anim {
    font-size: 1rem;
    margin-top: 20px;
  }
  .icon-wrap-anim {
    width: 100px;
    height: 100px;
  }
}
</style>
