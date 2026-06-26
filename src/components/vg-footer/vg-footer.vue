<template>
  <footer>
    <div class="vg-container">
      <div class="vg-footer-content">
        <div class="vg-footer-info">
          <span class="vg-logo-text">VOLTGAR</span>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam, libero quibusdam? Pariatur, esse in adipisci commodi dolorum nostrum nisi quod!</p>
          <ul class="vg-footer-contact">
            <li>
              <span></span>
              <span class="vg-footer-contact-desc vg-nav-link">+45 12 23 111</span>
            </li>
            <li>
              <span></span>
              <span class="vg-footer-contact-desc vg-nav-link">lorem@gmail.com</span>
            </li>
            <li>
              <span></span>
              <span class="vg-footer-contact-desc vg-nav-link">European Union</span>
            </li>
          </ul>
        </div>
        <ul class="vg-d-flex vg-flex-dir-cl vg-gap-4">
          <h3 class="vg-text-h3">Lorem, ipsum.</h3>
          <li>
            <router-link to="/" class="vg-nav-link">About</router-link>
          </li>
          <li>
            <router-link to="/" class="vg-nav-link">Services</router-link>
          </li>
          <li>
            <router-link to="/" class="vg-nav-link">References</router-link>
          </li>
        </ul>
      </div>

      <div class="vg-footer-copy">
        <div class="vg-footer-copyright">
          <span class="footer-copy vg-text-body">&copy; 2024 Dental Clinic. All rights reserved.</span>;
        </div>
        <div class="vg-footer-privacy">
          <ul class="footer-policy-links vg-d-flex vg-align-center vg-gap-5">
            <li><router-link to="/privacy-policy" class="vg-nav-link">Privacy Policy</router-link></li>
            <li><router-link to="/terms-of-use" class="vg-nav-link">Terms of Service</router-link></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup></script>

<style scoped>
  ul {
    list-style: none;
  }

  footer {
    background-color: var(--navy-700);
  }

  .vg-logo-text {
    font-family: var(--font-heading);
    font-weight: var(--fw-600);
    font-size: 25px;
    letter-spacing: var(--ls-wide);
    color: white;
    text-decoration: none;
    transition: color 0.3s ease-in-out;
  }

  .vg-nav-link {
    font-family: var(--font-body);
    font-size: var(--fs-s);
    font-weight: var(--fw-500);
    line-height: var(--lh-body);
    letter-spacing: var(--ls-wide);
    color: var(--gray-200);
    text-decoration: none;
  }

  .vg-nav-link:hover {
    color: var(--accent-hover);
  }

  .vg-footer-content {
    padding-top: var(--space-9);
    padding-bottom: var(--space-8);
    display: flex;
    flex-direction: column;
    gap: var(--space-7);
  }

  @media (min-width: 768px) {
    .vg-footer-content {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  .vg-footer-info {
    max-width: 500px;
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .vg-footer-contact {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    list-style: none;
    padding-top: var(--space-5);
  }

  .vg-text-h3 {
    color: white;
  }

  .vg-footer-copy {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    border-top: 1px solid rgba(228, 231, 238, 0.3);
    padding-block: var(--space-4)
  }

  @media (min-width: 768px) {
    .vg-footer-copy {
      flex-direction: row;
      justify-content: space-between;
    }
  }
</style>
