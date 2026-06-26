<template>
  <div class="vg-spacer"></div>
  <section id="vg-section-references" class="vg-section-py">
    <div class="vg-container vg-d-flex vg-flex-dir-cl vg-gap-8">
      <div class="vg-d-flex vg-flex-dir-cl vg-gap-5 w-660">
        <h1 class="vg-text-h2">Lorem ipsum</h1>
        <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur optio inventore laborum, rerum tempore accusantium.</p>
      </div>
      <div class="vg-card-list">
        <div class="vg-card-list-item">
          <div class="vg-card">
            <img :src="img1" alt="Voltgar slika panela">
            <div class="card-body vg-d-flex vg-flex-dir-cl vg-gap-5">
              <h3 class="vg-text-h3">Lorem, ipsum dolor</h3>
              <p class="vg-text-body">Lorem ipsum dolor</p>
            </div>
          </div>
        </div>
        <div class="vg-card-list-item">
          <div class="vg-card">
            <img :src="img2" alt="Voltgar slika panela">
            <div class="card-body vg-d-flex vg-flex-dir-cl vg-gap-5">
              <h3 class="vg-text-h3">Lorem, ipsum dolor</h3>
              <p class="vg-text-body">Lorem ipsum dolor</p>
            </div>
          </div>
        </div>
        <div class="vg-card-list-item">
          <div class="vg-card">
            <img :src="img3" alt="Voltgar slika ugradnje panela">
            <div class="card-body vg-d-flex vg-flex-dir-cl vg-gap-5">
              <h3 class="vg-text-h3">Lorem, ipsum dolor</h3>
              <p class="vg-text-body">Lorem ipsum dolor.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import img1 from '@/assets/images/voltgar-slika-paneli-5.jpg';
  import img2 from '@/assets/images/voltgar-slika-paneli-6.jpg';
  import img3 from '@/assets/images/voltgar-slika-paneli-7.jpg';
</script>

<style scoped>
  #vg-home-good-to-know {
    background-color: #F7F9FB;
  }

  .vg-spacer {
    padding-block: var(--space-7)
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
