<script setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import { modalState } from "../store/modal.js";

const services = [
  "Car Battery Repair & Replacement",
  "Cooling System Repair",
  "Wheel Alignment",
  "Body Parts & Accessories",
  "Approved Inspections",
  "Driveline Repair",
  "Engine Flush",
];

const formData = ref({
  firstName: "",
  lastName: "",
  email: "",
  requiredService: "",
  message: "",
});

const isSubmitted = ref(false);

const closeModal = () => {
  modalState.isOpen = false;
};

// Reset submission state when modal opens
watch(() => modalState.isOpen, (newVal) => {
  if (newVal) {
    isSubmitted.value = false;
  }
});

// Handle escape key
const handleKeydown = (e) => {
  if (e.key === "Escape" && modalState.isOpen) {
    closeModal();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
});

const handleSubmit = () => {
  console.log("Form submitted:", formData.value);
  isSubmitted.value = true;
  
  // Reset form
  formData.value = {
    firstName: "",
    lastName: "",
    email: "",
    requiredService: "",
    message: "",
  };
};
</script>

<template>
  <div v-if="modalState.isOpen" class="modal-overlay" @click.self="closeModal">
    <div class="modal-container">
      <div class="modal-header">
        <h2>REQUEST A QUOTE</h2>
        <button class="close-btn" @click="closeModal" title="Back to site">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" fill="currentColor"/>
          </svg>
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="quote-form">
        <div class="form-row">
          <div class="form-group half">
            <label>First name *</label>
            <input v-model="formData.firstName" type="text" required />
            <span class="error-msg">Enter a first name.</span>
          </div>
          <div class="form-group half">
            <label>Last name *</label>
            <input v-model="formData.lastName" type="text" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group half">
            <label>Email *</label>
            <input v-model="formData.email" type="email" required />
          </div>
          <div class="form-group half">
            <label>Required Service *</label>
            <div class="select-wrapper">
              <select v-model="formData.requiredService" required>
                <option value="" disabled selected></option>
                <option v-for="service in services" :key="service" :value="service">
                  {{ service }}
                </option>
              </select>
            </div>
            <span class="error-msg">Choose an option.</span>
          </div>
        </div>

        <div class="form-group full">
          <label>Message</label>
          <textarea v-model="formData.message" rows="4"></textarea>
        </div>

        <div class="form-actions">
          <button type="submit" class="submit-btn">Submit</button>
        </div>

        <div v-if="isSubmitted" class="success-message">
          Thanks, we received your submission.
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 11000;
  backdrop-filter: blur(5px);
}

.modal-container {
  background: #000;
  border: 1px solid #fff;
  width: 95%;
  max-width: 1800px;
  padding: 60px 100px;
  position: relative;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  animation: modalEnter 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

@keyframes modalEnter {
  from { opacity: 0; transform: scale(0.95) translateY(20px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.modal-header h2 {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 300;
  color: #fff;
  margin: 0;
  letter-spacing: 3px;
}

.close-btn {
  background: transparent;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 5px;
  transition: opacity 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  opacity: 0.7;
}

.quote-form {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.form-row {
  display: flex;
  gap: 60px;
  flex-wrap: wrap; /* Added flex-wrap */
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group.half {
  flex: 1;
}

.form-group.full {
  width: 100%;
}

.form-group label {
  font-size: 0.95rem;
  color: #fff;
  font-weight: 500;
}

.error-msg {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.error-msg::before {
  content: 'ⓘ';
}

.form-group input, 
.form-group textarea,
.form-group select {
  font-family: inherit;
  background: transparent;
  border: 1px solid #fff;
  color: #fff;
  padding: 12px 15px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s;
}

.form-group input::placeholder {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.85rem;
}

.form-group input:focus, 
.form-group textarea:focus,
.form-group select:focus {
  border-color: #ff0000;
}

.select-wrapper {
  position: relative;
}

.select-wrapper::after {
  content: '▼';
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #fff;
  pointer-events: none;
  font-size: 0.8rem;
}

.form-group select {
  width: 100%;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
}

.form-group select option {
  background: #000;
  color: #fff;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

.success-message {
  font-size: 0.9rem;
  color: #fff;
  margin-top: 20px;
  opacity: 0;
  animation: fadeIn 0.4s forwards;
}

@keyframes fadeIn {
  to { opacity: 1; }
}

.submit-btn {
  font-family: inherit;
  background: transparent;
  border: 1px solid #ff0000;
  color: #ff0000;
  padding: 14px 100px;
  font-size: 1.1rem;
  border-radius: 40px;
  cursor: pointer;
  transition: all 0.3s;
}

.submit-btn:hover {
  background: #ff0000;
  color: #fff;
}

@media (max-width: 1024px) {
  .modal-container {
    padding: 40px 50px;
  }
  .form-row {
    gap: 30px;
  }
}

@media (max-width: 600px) {
  .form-row {
    flex-direction: column;
    gap: 15px;
  }
  .modal-container {
    padding: 40px 20px;
    width: 92%;
    max-height: 90vh;
    overflow-y: auto;
  }
  .modal-header h2 {
    font-size: clamp(1.5rem, 6vw, 2.2rem);
  }
  .submit-btn {
    width: 100%;
    padding: 14px 0;
  }
}
</style>
