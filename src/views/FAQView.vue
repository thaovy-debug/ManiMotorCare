<script setup>
import { ref, onMounted } from 'vue';

const activeTab = ref('General');
const openItem = ref(null);

const faqData = {
  'General': [
    {
      q: "What is an FAQ section?",
      a: "An FAQ section can be used to quickly answer common questions about your business like \"Where do you ship to?\", \"What are your opening hours?\", or \"How can I book a service?\"."
    },
    {
      q: "Why do FAQs matter?",
      a: "FAQs are a great way to help site visitors find quick answers to common questions about your business and create a better navigation experience."
    },
    {
      q: "Where can I add my FAQs?",
      a: "FAQs can be added to any page on your site or to your Wix mobile app, giving access to members on the go."
    }
  ],
  'Setting up FAQs': [
    {
      q: "How do I add a new question & answer?",
      a: "To add a new FAQ follow these steps:\n1. Manage FAQs from your site dashboard or in the Editor\n2. Add a new question & answer\n3. Assign your FAQ to a category\n4. Save and publish."
    },
    {
      q: "Can I insert an image, video, or GIF in my FAQ?",
      a: "Yes. To add media follow these steps:\n1. Manage FAQs from your site dashboard or in the Editor\n2. Create a new FAQ or edit an existing one\n3. From the answer text box click on the video, image or GIF icon\n4. Add media from your library and save."
    },
    {
      q: "How do I edit or remove the 'Frequently Asked Questions' title?",
      a: "You can edit the title from the FAQ 'Settings' tab in the Editor.\nTo remove the title from your mobile app go to the 'Site & App' tab in your Owner's app and customize."
    }
  ]
};

const toggleItem = (index) => {
  openItem.value = openItem.value === index ? null : index;
};

const switchTab = (tab) => {
  activeTab.value = tab;
  openItem.value = null;
};

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-me').forEach(el => observer.observe(el));
});
</script>

<template>
  <div class="faq-page">
    <div class="container">
      <!-- Title is STATIC/FIXED -->
      <h2 class="main-title">Frequently Asked Questions</h2>
      <hr class="thin-line" />

      <!-- Tabs labels animate -->
      <div class="tabs-container animate-me">
        <button 
          v-for="tab in Object.keys(faqData)" 
          :key="tab"
          @click="switchTab(tab)"
          :class="{ active: activeTab === tab }"
          class="tab-btn"
        >
          {{ tab }}
        </button>
      </div>

      <!-- FAQ list animates -->
      <div class="faq-list animate-me">
        <div 
          v-for="(item, index) in faqData[activeTab]" 
          :key="index"
          class="faq-item"
          :class="{ expanded: openItem === index }"
        >
          <div class="faq-header" @click="toggleItem(index)">
            <span class="question">{{ item.q }}</span>
            <span class="arrow-icon">
              <!-- Inline SVG arrows for pixel perfection -->
              <svg v-if="openItem === index" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                <path d="M18 15L12 9L6 15" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                <path d="M6 9L12 15L18 9" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </div>
          
          <div class="faq-answer-wrapper" :style="{ maxHeight: openItem === index ? '500px' : '0' }">
            <div class="faq-answer">
              <p class="answer-text">{{ item.a }}</p>
              <div class="social-share">
                <a href="#"><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
                <a href="#"><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z"/></svg></a>
                <a href="#"><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
                <a href="#"><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M14.851 11.923c-.179-.178-.321-.33-.351-.35a.315.315 0 010-.447c.03-.02.437-.419.64-.67.243-.3.447-.64.65-.924.314-.427.538-.853.64-1.28.101-.397.091-.702-.031-.915-.152-.264-.497-.365-.954-.365-.244 0-.488.02-.731.071-.416.082-.823.234-1.22.457-.396.224-.76.518-1.076.874-.193.193-.365.416-.528.64-.173.233-.335.477-.487.73-.203.356-.376.711-.518 1.066a7.17 7.17 0 00-.366 1.157c-.03.183-.061.346-.081.488H8.841c.02-.132.05-.275.08-.437.072-.34.183-.716.326-1.127.142-.401.325-.802.548-1.209.203-.406.447-.792.731-1.157.295-.366.62-.711.975-1.016.355-.304.75-.548 1.168-.74.457-.214.934-.325 1.432-.325.751 0 1.34.203 1.767.61.386.375.589.873.589 1.472 0 .61-.193 1.25-.569 1.889a9.66 9.66 0 01-1.34 1.726c-.193.193-.386.386-.59.579l1.453 1.452h-2.16zM24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12zm-2 0c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10 10-4.477 10-10z"/></svg></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq-page {
  background-color: #000;
  color: #fff;
  min-height: 90vh;
  padding-top: 120px;
  padding-bottom: 150px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 4vw;
}

.main-title {
  font-size: clamp(1.8rem, 5vw, 2.2rem);
  font-weight: 300;
  margin-bottom: 40px;
  letter-spacing: -0.2px;
}

.thin-line {
  width: 100%;
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  margin: 0;
}

.tabs-container {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  margin-top: 40px;
  margin-bottom: 20px;
  opacity: 0;
}
.tabs-container.is-visible {
  animation: fadeInUpSmall 1s forwards;
}

.tab-btn {
  background: none;
  border: none;
  color: #fff;
  font-size: 0.95rem; /* Scaled down */
  font-weight: 300;
  cursor: pointer;
  padding: 10px 0;
  position: relative;
  transition: all 0.3s ease;
}
.tab-btn.active {
  border-bottom: 2px solid #fff;
}

.faq-list {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  opacity: 0;
}
.faq-list.is-visible {
  animation: fadeInUpSmall 1s 0.2s forwards;
}

.faq-item {
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.faq-header {
  padding: 20px 30px; /* Thinner padding */
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.question {
  font-size: 1.15rem; /* Scaled down significantly like image 2 */
  font-weight: 300;
}

.faq-answer-wrapper {
  overflow: hidden;
  transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-answer {
  padding: 0 30px 25px;
}

.answer-text {
  font-size: 0.95rem; /* Smaller text */
  line-height: 1.5;
  font-weight: 300;
  margin-bottom: 20px;
  white-space: pre-line;
  color: rgba(255, 255, 255, 0.9);
}

.social-share {
  display: flex;
  gap: 15px;
}
.social-share a {
  color: #fff;
  transition: opacity 0.3s ease;
}

@keyframes fadeInUpSmall {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .main-title { font-size: 1.8rem; }
  .question { font-size: 1rem; }
  .tabs-container { gap: 20px; }
  .faq-header { padding: 15px 20px; }
  .faq-answer { padding: 0 20px 15px; }
}
</style>
