<script setup>
defineProps({
  name: String, // 'brake', 'tires', 'diesel', 'battery', 'cooling', 'wheel', 'body', 'fuel', 'transmission'
  size: {
    type: [String, Number],
    default: 100
  }
});
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" class="service-svg" xmlns="http://www.w3.org/2000/svg">
    <!-- Common outer circle -->
    <circle cx="50" cy="50" r="42" stroke="white" stroke-width="1.5" fill="none" />
    
    <!-- BRAKE -->
    <g v-if="name === 'brake'">
      <circle cx="50" cy="50" r="12" stroke="white" stroke-width="2" fill="none" />
      <path d="M30 40 A35 35 0 0 1 50 15" stroke="#ff0000" stroke-width="3" fill="none" stroke-linecap="round" />
      <path d="M30 40 L25 35 A40 40 0 0 1 50 10 L50 15 Z" fill="#ff0000" />
    </g>

    <!-- TIRES -->
    <g v-if="name === 'tires'">
      <circle cx="50" cy="50" r="6" fill="white" />
      <circle cx="50" cy="50" r="30" stroke="white" stroke-width="1" fill="none" />
      <circle cx="50" cy="50" r="38" stroke="#ff0000" stroke-width="2" fill="none" stroke-dasharray="4 4" />
    </g>

    <!-- DIESEL -->
    <g v-if="name === 'diesel'">
      <circle cx="50" cy="35" r="5" stroke="white" stroke-width="2" fill="none" />
      <circle cx="35" cy="60" r="5" stroke="white" stroke-width="2" fill="none" />
      <circle cx="65" cy="62" r="5" stroke="white" stroke-width="2" fill="none" />
      <path d="M50 35 L35 60 L65 62 Z" stroke="#ff0000" stroke-width="2" fill="none" />
      <circle cx="50" cy="35" r="2" fill="#ff0000" />
    </g>

    <!-- BATTERY -->
    <g v-if="name === 'battery'">
      <path d="M40 30 L60 45 L40 55 L58 75" stroke="#ff0000" stroke-width="3" fill="none" stroke-linecap="round" />
      <circle cx="25" cy="35" r="6" stroke="white" stroke-width="2" fill="none" />
      <path d="M22 35 H28 M25 32 V38" stroke="white" stroke-width="1.5" />
      <circle cx="75" cy="65" r="6" stroke="white" stroke-width="2" fill="none" />
      <path d="M72 65 H78" stroke="white" stroke-width="1.5" />
    </g>

    <!-- COOLING -->
    <g v-if="name === 'cooling'">
      <circle cx="50" cy="50" r="10" stroke="#ff0000" stroke-width="2" fill="none" />
      <path d="M50 50 Q65 30 50 15 Q35 30 50 50" fill="#ff0000" transform="rotate(0 50 50)" />
      <path d="M50 50 Q65 30 50 15 Q35 30 50 50" fill="#ff0000" transform="rotate(72 50 50)" />
      <path d="M50 50 Q65 30 50 15 Q35 30 50 50" fill="#ff0000" transform="rotate(144 50 50)" />
      <path d="M50 50 Q65 30 50 15 Q35 30 50 50" fill="#ff0000" transform="rotate(216 50 50)" />
      <path d="M50 50 Q65 30 50 15 Q35 30 50 50" fill="#ff0000" transform="rotate(288 50 50)" />
    </g>

    <!-- WHEEL -->
    <g v-if="name === 'wheel'">
      <circle cx="50" cy="50" r="8" fill="#ff0000" />
      <circle cx="50" cy="50" r="30" stroke="#ff0000" stroke-width="2" fill="none" />
      <path d="M50 10 V20 M10 50 H20 M50 80 V90 M80 50 H90" stroke="white" stroke-width="2" />
      <path d="M50 10 A40 40 0 0 1 90 50" stroke="white" stroke-width="1" fill="none" />
      <path d="M50 90 A40 40 0 0 1 10 50" stroke="white" stroke-width="1" fill="none" />
    </g>

    <!-- BODY -->
    <g v-if="name === 'body'">
      <circle cx="50" cy="50" r="38" stroke="#ff0000" stroke-width="2" fill="none" />
      <circle cx="50" cy="50" r="5" fill="#ff0000" />
      <path d="M50 50 L50 12 M50 50 L20 75 M50 50 L80 75" stroke="#ff0000" stroke-width="2" />
      <path d="M50 20 A30 30 0 0 1 75 60" stroke="white" stroke-width="1" fill="none" />
    </g>

    <!-- FUEL -->
    <g v-if="name === 'fuel'">
      <path d="M30 40 Q40 30 50 40 T70 40" stroke="#ff0000" stroke-width="2" fill="none" />
      <path d="M30 50 Q40 40 50 50 T70 50" stroke="#ff0000" stroke-width="2" fill="none" />
      <path d="M30 60 Q40 50 50 60 T70 60" stroke="#ff0000" stroke-width="2" fill="none" />
      <path d="M30 70 Q40 60 50 70 T70 70" stroke="#ff0000" stroke-width="2" fill="none" />
    </g>

    <!-- TRANSMISSION -->
    <g v-if="name === 'transmission'">
      <path d="M35 30 V70 M35 50 H65 M65 30 V70 M50 30 V70" stroke="#ff0000" stroke-width="2" fill="none" />
      <circle cx="35" cy="30" r="3" fill="#ff0000" />
      <circle cx="50" cy="30" r="3" fill="#ff0000" />
      <circle cx="65" cy="30" r="3" fill="#ff0000" />
      <circle cx="35" cy="70" r="3" fill="#ff0000" />
      <circle cx="65" cy="70" r="3" fill="#ff0000" />
    </g>
  </svg>
</template>

<style scoped>
.service-svg {
  display: block;
}
</style>
