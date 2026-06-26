<template>
  <section id="vg-home-good-to-know" class="vg-section-py">
    <div class="vg-container vg-d-flex vg-flex-dir-cl vg-gap-8">
      <h2 class="vg-text-h2">Lorem ipsum dolor sit amet</h2>
      <div class="vg-card-list">
        <div class="vg-card-list-item">
          <div class="vg-card">
            <img :src="img1" alt="Voltgar slika panela">
            <div class="card-body vg-d-flex vg-flex-dir-cl vg-gap-5">
              <h3 class="vg-text-h3">Lorem, ipsum dolor</h3>
              <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, reiciendis aliquid provident neque deleniti itaque commodi ipsam quam quasi fuga.</p>
              <router-link to="/" class="vg-link">Read more</router-link>
            </div>
          </div>
        </div>
        <div class="vg-card-list-item">
          <div class="vg-card">
            <img :src="img2" alt="Voltgar slika panela">
            <div class="card-body vg-d-flex vg-flex-dir-cl vg-gap-5">
              <h3 class="vg-text-h3">Lorem, ipsum dolor</h3>
              <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, reiciendis aliquid provident neque deleniti itaque commodi ipsam quam quasi fuga.</p>
              <router-link to="/" class="vg-link">Read more</router-link>
            </div>
          </div>
        </div>
        <div class="vg-card-list-item">
          <div class="vg-card">
            <img :src="img3" alt="Voltgar slika ugradnje panela">
            <div class="card-body vg-d-flex vg-flex-dir-cl vg-gap-5">
              <h3 class="vg-text-h3">Lorem, ipsum dolor</h3>
              <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, reiciendis aliquid provident neque deleniti itaque commodi ipsam quam quasi fuga.</p>
              <router-link to="/" class="vg-link">Read more</router-link>
            </div>
          </div>
        </div>
        </div>
      </div>
  </section>
</template>

<script setup>
  import img1 from '@/assets/images/voltgar-slika-paneli-1.jpg';
  import img2 from '@/assets/images/voltgar-slika-paneli-2.jpg';
  import img3 from '@/assets/images/voltgar-slika-ugradnja-panela-1.jpg';
</script>

<style scoped>
  #vg-home-good-to-know {
    background-color: #F7F9FB;
  }
  
  .vg-card-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-7);
  }

  @media (min-width: 768px) {
    .vg-card-list  {
      grid-template-columns: 1fr 1fr 1fr;
      gap: var(--space-5);
    }
  }

  .card-body {
    padding-top: var(--space-5);
  }
</style>
