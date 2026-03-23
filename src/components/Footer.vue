<script setup>
import { onMounted } from 'vue';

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

  document.querySelectorAll('.animate-footer').forEach(el => observer.observe(el));
});
</script>

<template>
  <footer class="main-footer">
    <div class="footer-container">
      <!-- Row 1: Logo -->
      <div class="footer-row row-logo animate-footer">
        <div class="logo">
          <span class="logo-red">MANI</span>
          <span class="logo-small">Computerized<br />Auto Service</span>
        </div>
      </div>
      <hr class="footer-divider" />

      <!-- Row 2: Contact Info -->
      <div class="footer-row row-contact animate-footer">
        <div class="contact-col">
          <h4>Contact Us</h4>
          <p>Call us on 123-456-7890</p>
          <p>info@mysite.com</p>
        </div>
        <div class="contact-col">
          <p>500 Terry Francine Street</p>
          <p>San Francisco, CA 94158</p>
        </div>
        <div class="contact-col">
          <p>Mon- Fri: 8am- 6pm</p>
          <p>Saturday: 8am-1pm</p>
        </div>
      </div>
      <hr class="footer-divider" />

      <!-- Row 3: Social & Community -->
      <div class="footer-row row-social animate-footer">
        <div class="community-text">
          <p>We would love to see you as a<br />part of our Auto Community</p>
        </div>
        <div class="social-links">
          <a href="#" class="social-link">Facebook</a>
          <a href="#" class="social-link">Twitter</a>
          <a href="#" class="social-link">LinkedIn</a>
        </div>
      </div>
      <hr class="footer-divider" />

      <!-- Row 4: Inquiry Form -->
      <div class="footer-row row-form animate-footer">
        <div class="form-text">
          <h3>For quotes or any<br />inquiry, contact us</h3>
        </div>
        <form class="inquiry-form" @submit.prevent>
          <div class="form-grid">
            <div class="form-group">
              <label>First name *</label>
              <input type="text" required />
            </div>
            <div class="form-group">
              <label>Last name *</label>
              <input type="text" required />
            </div>
          </div>
          <div class="form-group">
            <label>Email *</label>
            <input type="email" required />
          </div>
          <div class="form-group">
            <label>Long answer</label>
            <textarea rows="4"></textarea>
          </div>
          <div class="form-submit">
            <button type="submit" class="submit-btn">Submit</button>
          </div>
        </form>
      </div>
      <hr class="footer-divider" />

      <!-- Row 5: Bottom Legal -->
      <div class="footer-row row-bottom animate-footer">
        <div class="legal-links">
          <a href="#">Accessibility Statement</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>
        <div class="copyright">
          <p>© 2035 by MANI Computerized Auto Service. Powered and secured by Wix</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.main-footer {
  background-color: #000;
  color: #fff;
  padding: 80px 4vw 40px;
  width: 100%;
  overflow: hidden;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-row {
  width: 100%;
  padding: 40px 0;
  opacity: 0;
}
.footer-row.is-visible {
  animation: fadeInUp 1s forwards;
}

.footer-divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  margin: 0;
}

/* Row 1: Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}
.logo-red {
  color: #ff0000;
  font-size: 2.2rem;
  font-weight: 500;
  letter-spacing: 2px;
}
.logo-small {
  font-size: 0.8rem;
  line-height: 1.2;
  font-weight: 300;
  text-transform: uppercase;
}

/* Row 2: Contact Info */
.row-contact {
  display: flex;
  justify-content: flex-start;
  gap: 15%;
}
.contact-col h4 {
  font-size: 1.2rem;
  font-weight: 400;
  margin-bottom: 25px;
}
.contact-col p {
  font-size: 1rem;
  font-weight: 300;
  margin: 5px 0;
}

/* Row 3: Social */
.row-social {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.community-text p {
  font-size: 1.2rem;
  font-weight: 300;
  line-height: 1.4;
}
.social-links {
  display: flex;
  gap: 80px;
}
.social-link {
  color: #fff;
  text-decoration: none;
  font-size: 2.5rem;
  font-weight: 300;
  border-bottom: 2px solid #fff;
  line-height: 1.2;
}

/* Row 4: Inquiry Form */
.row-form {
  display: flex;
  gap: 10%;
  align-items: flex-start;
}
.form-text h3 {
  font-size: 1.8rem;
  font-weight: 300;
  line-height: 1.3;
  margin: 0;
}
.inquiry-form {
  flex: 1;
  max-width: 800px;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.form-group {
  margin-bottom: 25px;
}
.form-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 300;
  margin-bottom: 8px;
}
.form-group input, 
.form-group textarea {
  width: 100%;
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0.5);
  padding: 12px;
  color: #fff;
  font-size: 1rem;
  outline: none;
}
.form-group input:focus, 
.form-group textarea:focus {
  border-color: #fff;
}
.form-submit {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
.submit-btn {
  background: transparent;
  color: #ff0000;
  border: 1px solid #ff0000;
  padding: 12px 80px;
  border-radius: 30px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}
.submit-btn:hover {
  background: #ff0000;
  color: #fff;
}

/* Row 5: Bottom Legal */
.row-bottom {
  display: flex;
  flex-direction: column;
  gap: 25px;
  padding-bottom: 0;
}
.legal-links {
  display: flex;
  gap: 40px;
}
.legal-links a {
  color: #fff;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 300;
}
.copyright p {
  font-size: 0.95rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.7);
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

/* Responsiveness */
@media (max-width: 1024px) {
  .row-contact, .row-social, .row-form {
    flex-direction: column;
    gap: 40px;
  }
  .social-links {
    flex-wrap: wrap;
    gap: 40px;
  }
  .social-link {
    font-size: 1.8rem;
  }
  .form-grid {
    grid-template-columns: 1fr;
  }
  .submit-btn {
    width: 100%;
  }
}
</style>
