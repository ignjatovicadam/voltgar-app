<template>
  <section id="vg-section-hero" class="vg-section-py">
    <div class="vg-container vg-d-flex vg-flex-dir-cl vg-justify-center vg-gap-5">
      <h1 class="vg-text-hero vg-w-660">Lorem ipsum dolor sit</h1>
      <p class="vg-text-hero-p vg-w-660">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum, iure molestiae</p>
      <router-link to="/" class="vg-button vg--primary">Lorem ipsum</router-link>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
  #vg-section-hero {
    height: min(100vh, 900px);
    background-image:
      linear-gradient(#00000073,#0009),
      url('@/assets/images/voltar-hero-background.jpg');
    background-size: cover;
    background-position: center;
  }

  .vg-container {
    height: 100%;
  }

  .vg-w-660 {
    max-width: 660px;
  }
</style>
