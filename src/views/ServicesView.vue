<script setup>
import { onMounted } from 'vue';
import ServiceCard from "../components/ServiceCard.vue";

const services = [
  {
    icon: "brake",
    title: "Brake System Repair",
    description:
      "Comprehensive brake service including pad replacement, rotor resurfacing, and fluid flush for optimal stopping power.",
  },
  {
    icon: "tires",
    title: "Tires Repair & Replacement",
    description:
      "Tire rotation, balancing, and sales of major brands. We ensure your grip on the road is never compromised.",
  },
  {
    icon: "diesel",
    title: "Diesel Engine Repair",
    description:
      "Expert diagnostic and repair services for light-duty diesel engines, focusing on efficiency and longevity.",
  },
  {
    icon: "battery",
    title: "Car Battery Repair & Replacement",
    description:
      "Battery testing, cleaning, and replacement with premium long-life batteries to keep you starting reliably.",
  },
  {
    icon: "cooling",
    title: "Cooling System Repair",
    description:
      "Radiator repair, coolant flush, and water pump replacement to prevent engine overheating.",
  },
  {
    icon: "wheel",
    title: "Wheel Alignment",
    description:
      "Precision laser alignment to ensure even tire wear and stable, predictable handling.",
  },
  {
    icon: "body",
    title: "Body Parts & Accessories",
    description:
      "Installation of high-quality replacement body parts and aesthetic accessories to restore or enhance your vehicle.",
  },
  {
    icon: "fuel",
    title: "Fuel System Repair",
    description:
      "Fuel injector cleaning, pump replacement, and system diagnostics for peak performance and economy.",
  },
  {
    icon: "transmission",
    title: "Transmission System Repair",
    description:
      "Major and minor transmission repairs, including fluid changes and complete rebuilds.",
  },
];

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    observer.observe(el);
  });
});
</script>

<template>
  <main class="services-wrapper">
    <!-- Hero Section for Services -->
    <section class="services-hero">
      <div class="hero-bg-overlay"></div>
      <div class="hero-content animate-on-scroll">
        <span class="sub-title">Expert Care</span>
        <h1 class="main-title">OUR SERVICES</h1>
        <p class="hero-desc">
          Providing the highest quality automotive care with state-of-the-art 
          diagnostics and personalized service for every vehicle.
        </p>
      </div>
    </section>

    <!-- Services Grid Section -->
    <section class="services-page">
      <div class="services-grid">
        <ServiceCard
          v-for="(service, index) in services"
          :key="index"
          :icon="service.icon"
          :title="service.title"
          :description="service.description"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.services-wrapper {
  background: #000;
  width: 100%;
}

.services-hero {
  position: relative;
  height: 60vh;
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1920&auto=format&fit=crop') center center/cover fixed;
}

.hero-bg-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.9));
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  padding: 0 20px;
  opacity: 0;
}
.hero-content.is-visible {
  animation: fadeInUp 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.sub-title {
  color: #ff0000;
  text-transform: uppercase;
  letter-spacing: 4px;
  font-weight: 500;
  font-size: 1rem;
  display: block;
  margin-bottom: 20px;
}

.main-title {
  color: #fff;
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 400;
  letter-spacing: 2px;
  margin: 0 0 30px;
}

.hero-desc {
  color: rgba(255, 255, 255, 0.7);
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.2rem;
  line-height: 1.6;
  font-weight: 300;
}

.services-page {
  padding: 80px 0 120px;
}

.services-grid {
  width: min(1440px, calc(100% - 72px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(50px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 1024px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .services-hero {
    height: 50vh;
  }
}

@media (max-width: 768px) {
  .services-grid {
    width: calc(100% - 24px);
    grid-template-columns: 1fr;
  }
  .main-title {
    font-size: 2.5rem;
  }
}
</style>
