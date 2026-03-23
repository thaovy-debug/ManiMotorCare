<template>
  <section id="services" class="services">
    <div class="grid-container">
      <!-- Title Box -->
      <div class="grid-item title-box">
        <h3>Our Services</h3>
      </div>
      
      <!-- Row 2 -->
      <div class="grid-item">
        <div class="icon-wrap"><div class="icon-inner">⚡</div></div>
        <h4>Car Battery Repair<br>& Replacement</h4>
      </div>
      <div class="grid-item">
        <div class="icon-wrap"><div class="icon-inner">⚡</div></div>
        <h4>Car Battery Repair<br>& Replacement</h4>
      </div>

      <!-- Row 3 -->
      <div class="grid-item">
        <div class="icon-wrap"><div class="icon-inner">🌀</div></div>
        <h4>A/C Repair</h4>
      </div>
      <div class="grid-item wide-box">
        <div class="wide-content">
          <h4>PROVIDING THE<br>HIGHEST QUALITY<br>CAR CARE SERVICES</h4>
          <a href="#" class="btn-circle-small">Read More</a>
        </div>
      </div>

      <!-- Row 4 -->
      <div class="grid-item">
        <div class="icon-wrap"><div class="icon-inner">⚙️</div></div>
        <h4>Brake System<br>Repair</h4>
      </div>
      <div class="grid-item">
        <div class="icon-wrap"><div class="icon-inner">🔧</div></div>
        <h4>Diesel Engine<br>Repair</h4>
      </div>
      <div class="grid-item">
        <div class="icon-wrap"><div class="icon-inner">🔘</div></div>
        <h4>Wheel<br>Alignment</h4>
      </div>
      <div class="grid-item">
        <div class="icon-wrap"><div class="icon-inner">🕹️</div></div>
        <h4>Transmission<br>System Repair</h4>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  max-width: 950px;
}
.grid-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  border: 1px solid rgba(255,255,255,0.2);
  background-color: rgba(0,0,0,0.85); /* Slightly transparent black */
}

.grid-item {
  border: 1px solid rgba(255,255,255,0.2);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px 20px;
  color: white;
  transition: background 0.3s;
}
.grid-item:hover {
  background-color: rgba(255,255,255,0.05);
}

.title-box {
  grid-column: span 4;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 10px 20px;
  height: 50px; /* Slimmer title box */
}
.title-box h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 400;
  color: #ddd;
}

/* Row 2 */
.grid-item:nth-child(2),
.grid-item:nth-child(3) {
  grid-column: span 2;
  padding: 60px 20px;
}

/* Row 3 */
.grid-item:nth-child(4) {
  grid-column: span 1;
}
.wide-box {
  grid-column: span 3;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}
.wide-content {
  display: flex;
  align-items: center;
  gap: 60px;
  text-align: left;
}
.wide-content h4 {
  font-size: 1.4rem;
  line-height: 1.4;
  font-weight: 300;
  margin: 0;
}

/* Icons */
.icon-wrap {
  width: 70px;
  height: 70px;
  border: 2px solid #555;
  border-radius: 50%;
  padding: 5px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon-inner {
  width: 100%;
  height: 100%;
  border: 2px solid #e62020;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

h4 {
  font-size: 0.85rem;
  font-weight: 400;
  line-height: 1.4;
  margin: 0;
  color: #ddd;
}

.btn-circle-small {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 50%;
  color: white;
  font-size: 0.8rem;
  text-decoration: none;
  transition: 0.3s;
}
.btn-circle-small:hover {
  background: white;
  color: #000;
}
</style>
