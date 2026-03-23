<script setup>
import ServiceIcon from './ServiceIcon.vue';

defineProps({
  icon: String, // 'brake', 'tires', 'diesel', 'battery', 'cooling', 'wheel', 'body', 'fuel', 'transmission'
  title: String,
  description: String
});
</script>

<template>
  <div class="service-card animate-on-scroll">
    <div class="card-inner">
      <div class="icon-wrapper">
        <ServiceIcon :name="icon" size="100" />
      </div>
      <div class="text-wrapper">
        <h3 class="service-title">{{ title }}</h3>
        <p class="service-desc">{{ description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.service-card {
  position: relative;
  background-color: #000;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  transition: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.service-card:hover {
  background-color: #0a0a0a;
}

.card-inner {
  padding: 80px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.service-card:hover .card-inner {
  transform: translateY(-10px);
}

.icon-wrapper {
  width: 100px;
  height: 100px;
  margin-bottom: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.service-card.is-visible .icon-wrapper {
  animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.service-card:hover .icon-wrapper {
  transform: scale(1.1);
}

.text-wrapper {
  opacity: 0;
}

.service-card.is-visible .text-wrapper {
  animation: fadeInDown 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s forwards;
}

.service-title {
  color: #fff;
  font-size: 1.5rem;
  font-weight: 400;
  margin-bottom: 20px;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: color 0.3s;
}

.service-card:hover .service-title {
  color: #ff0000;
}

.service-desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 1rem;
  line-height: 1.7;
  font-weight: 300;
  max-width: 280px;
  transition: color 0.3s;
}

.service-card:hover .service-desc {
  color: rgba(255, 255, 255, 0.9);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1024px) {
  .service-card {
    border-right: 1px solid rgba(255, 255, 255, 0.1);
  }
  .card-inner {
    padding: 60px 25px;
  }
}

@media (max-width: 768px) {
  .service-card {
    border-right: none;
  }
}
</style>
