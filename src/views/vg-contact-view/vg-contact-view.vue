<template>
  <div class="vg-spacer"></div>
  <section id="vg-section-contact" class="vg-section-py">
    <div class="vg-container">
      <div class="vg-d-flex vg-flex-dir-cl vg-gap-5">
        <div class="vg-d-flex vg-flex-dir-cl vg-gap-5">
          <h1 class="vg-text-h2">Lorem, ipsum dolor.</h1>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, officiis culpa!</p>
        </div>
        <ul class="vg-contact">
          <li>
            <span></span>
            <span class="vg-nav-link">+45 12 23 111</span>
          </li>
          <li>
            <span></span>
            <span class="vg-nav-link">lorem@gmail.com</span>
          </li>
          <li>
            <span></span>
            <span class="vg-nav-link">European Union</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
  section {
    background-color: #F7F9FB;
  }

  .vg-spacer {
    padding-block: var(--space-7)
  }

  .vg-contact {
    border-top: 1px solid rgb(230, 233, 235);
    padding-block: var(--space-4)
  }

  ul {
    list-style: none;
  }

  .vg-nav-link {
    font-family: var(--font-body);
    font-size: var(--fs-s);
    font-weight: var(--fw-500);
    line-height: var(--lh-body);
    letter-spacing: var(--ls-wide);
    color: var(--gray-300);
    text-decoration: none;
  }

  @media (min-width: 768px) {
    .vg-contact {
      max-width: 660px;
    }
  }
</style>
