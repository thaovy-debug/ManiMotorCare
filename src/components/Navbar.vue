<script setup>
import { ref } from "vue";
import { modalState } from "../store/modal.js";

const isMenuOpen = ref(false);
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const openQuote = () => {
  modalState.isOpen = true;
  isMenuOpen.value = false;
};
</script>

<template>
  <header class="navbar-wrapper">
    <div class="navbar-inner">
      <router-link to="/" class="logo" @click="isMenuOpen = false">
        <span class="logo-red">MANI</span>
        <span class="logo-text">Computerized<br />Auto Service</span>
      </router-link>

      <button class="hamburger" @click="toggleMenu" aria-label="Menu">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>

      <div class="nav-container" :class="{ 'mobile-open': isMenuOpen }">
        <nav class="nav-links">
          <router-link to="/services" @click="isMenuOpen = false"
            >Services</router-link
          >
          <router-link to="/about" @click="isMenuOpen = false"
            >About Us</router-link
          >
          <router-link to="/tips" @click="isMenuOpen = false"
            >Mani's Tips</router-link
          >
          <router-link to="/faq" @click="isMenuOpen = false">FAQ</router-link>
          <router-link to="/contact-footer" @click="isMenuOpen = false"
            >Contact</router-link
          >
        </nav>

        <button
          class="btn-outline"
          @click="openQuote"
        >
          Request a quote
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar-wrapper {
  width: 100%;
  background-color: #000;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  z-index: 1000;
}
.navbar-inner {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2vw;
  height: 120px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 15px;
  text-decoration: none;
}
.logo-red {
  color: #ff0000;
  font-size: 3.2rem;
  font-weight: 300;
  letter-spacing: 2px;
}
.logo-text {
  font-size: 1.05rem;
  line-height: 1.3;
  color: #fff;
  font-weight: 300;
}
.nav-container {
  display: flex;
  align-items: center;
  gap: 50px;
}
.nav-links {
  display: flex;
  gap: 40px;
  font-size: 1.15rem;
  font-weight: 300;
}
.nav-links a {
  color: #fff;
  transition: color 0.3s;
  text-decoration: none;
}
.nav-links a:hover {
  color: #ff0000;
}
.btn-outline {
  white-space: nowrap;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  border: 1px solid #fff;
  padding: 14px 45px;
  border-radius: 40px;
  font-size: 1.15rem;
  font-weight: 300;
  transition: all 0.3s;
  color: #fff;
  text-decoration: none;
}
.btn-outline:hover {
  background: #fff;
  color: #000;
}

.hamburger {
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  flex-direction: column;
  gap: 5px;
  z-index: 1001;
}
.hamburger .bar {
  width: 30px;
  height: 2px;
  background: #fff;
  transition: 0.3s;
}

@media (max-width: 900px) {
  .navbar-inner {
    height: 80px;
  }
  .hamburger {
    display: flex;
  }
  .nav-container {
    position: fixed;
    top: 0;
    right: -100%;
    width: 300px;
    height: 100vh;
    background-color: #000;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: 0.4s ease-in-out;
    z-index: 1000;
    gap: 30px;
    border-left: 1px solid rgba(255, 255, 255, 0.1);
  }
  .nav-container.mobile-open {
    right: 0;
  }
  .nav-links {
    flex-direction: column;
    align-items: center;
    gap: 25px;
  }
}

@media (max-width: 480px) {
  .nav-container {
    width: 100%;
  }
  .logo {
    gap: 10px;
  }
  .logo-red {
    font-size: 2rem;
  }
  .logo-text {
    font-size: 0.7rem;
  }
}
</style>
