<template>
  <div class="vg-spacer"></div>
  <section id="vg-section-services-intro" class="vg-section-py">
    <div class="vg-container vg-d-flex vg-flex-dir-cl vg-gap-8">
      <div class="vg-d-flex vg-flex-dir-cl vg-gap-7">
        <div>
          <h1 class="vg-text-h2 vg-w-660">Lorem ipsum dolor sit, amet consectetur adipisicing</h1>
        </div>
        <div class="vg-d-flex vg-justify-end">
          <p class="vg-text-body vg-w-660">Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore facere quaerat sapiente, excepturi ex debitis suscipit, eligendi cum, corrupti sed numquam. Dolores, iusto sapiente. Reprehenderit maxime cum minus temporibus vitae!</p>
        </div>
      </div>
      <div class="vg-about-list">
        <div class="vg-about-item">
          <h3 class="vg-text-h3">Lorem ipsum dolor sit.</h3>
          <span class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, totam.</span>
        </div>
        <div class="vg-about-item">
          <h3 class="vg-text-h3">Lorem ipsum dolor sit.</h3>
          <span class="vg-text-body">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti, vel..</span>
        </div>
        <div class="vg-about-item">
          <h3 class="vg-text-h3">Lorem ipsum dolor sit.</h3>
          <span class="vg-text-body">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti, vel..</span>
        </div>
        <div class="vg-about-item">
          <h3 class="vg-text-h3">Lorem ipsum dolor sit.</h3>
          <span class="vg-text-body">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti, vel..</span>
        </div>
      </div>
    </div>
  </section>
  <section id="vg-section-services-gear" class="vg-section-py">
    <div class="vg-container">
      <h2 class="vg-text-h2">Lorem ipsum dolor sit amet consectetur</h2>
      <div class="vg-services-extra">
        <div class="vg-services-item">
          <h3 class="vg-text-h3">Lorem ipsum dolor sit</h3>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, corporis.</p>
          <img :src="img1" alt="">
        </div>
        <div class="vg-services-item">
          <h3 class="vg-text-h3">Lorem ipsum dolor sit</h3>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, corporis.</p>
          <img :src="img2" alt="">
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import img1 from '@/assets/images/voltgar-slika-paneli-5.jpg';
  import img2 from '@/assets/images/voltgar-slika-paneli-6.jpg';
</script>

<style scoped>
  #vg-section-services-intro {
    background-color: white;
  }

  .vg-w-660 {
    max-width: 660px;
  }

  .vg-spacer {
    padding-block: var(--space-7);
    background-color: white;
  }

  .vg-about-list {
    padding-top: var(--space-5);
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }

  @media (min-width: 768px) {
    .vg-about-list  {
      grid-template-columns: 1fr 1fr 1fr 1fr;
    }
  }

  .vg-about-item {
    padding-block: var(--space-5);
    padding-inline: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: 50px;
    color: var(--navy-700) !important;
    background-color: rgb(245, 246, 238);
  }

  @media (min-width: 768px) {
    .vg-about-item {
      gap: 120px;
    }
  }

  .vg-about-item h3 {
    max-width: 230px;
  }

  .vg-about-p {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  @media (min-width: 768px) {
    .vg-about-p {
      flex-direction: row;
      gap: var(--space-7);
      justify-content: space-between;

      p {
        flex-basis: 50%;
      }
    }
  }

  #vg-section-services-gear {
    background-color: #1A2B40;
  }

  .vg-services-extra {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    padding-top: var(--space-7);
  }

  @media (min-width: 768px) {
    .vg-services-extra {
      flex-direction: row;
      align-items: center;
    }
  }

  #vg-section-services-gear {
    h2 {
      color: white;
      max-width: 660px;
    }

    span {
      color: white;
    }
  }

  .vg-services-item {
    background-color: var(--navy-700);
    padding: var(--space-8);
    flex-basis: 50%;

    h3 {
      color: white;
      max-width: 230px;
      margin-bottom: 21px;
    }

    p {
      max-width: 300px;
      margin-bottom: 50px;
    }

    img {
      width: 100%;
      height: 250px;
      object-fit: cover;
    }
  }
</style>
