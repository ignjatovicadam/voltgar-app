<template>
  <div class="vg-spacer"></div>
  <section id="vg-section-about-intro" class="vg-section-py">
    <div class="vg-container vg-d-flex vg-flex-dir-cl vg-gap-8">
      <div class="vg-d-flex vg-flex-dir-cl vg-gap-7">
        <div>
          <h1 class="vg-text-h2 vg-w-660">Lorem ipsum dolor sit, amet consectetur adipisicing</h1>
        </div>
        <div class="vg-d-flex vg-justify-end">
          <p class="vg-text-body vg-w-660">Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore facere quaerat sapiente, excepturi ex debitis suscipit, eligendi cum, corrupti sed numquam. Dolores, iusto sapiente. Reprehenderit maxime cum minus temporibus vitae!</p>
        </div>
        <img :src="img" alt="">
      </div>
      <div class="vg-about-list">
        <div class="vg-about-item">
          <span class="vg-text-body">Lorem, ipsum.</span>
          <span class="vg-text-h2">Lorem.</span>
        </div>
        <div class="vg-about-item">
          <span class="vg-text-body">Lorem, ipsum.</span>
          <span class="vg-text-h2">Lorem.</span>
        </div>
        <div class="vg-about-item">
          <span class="vg-text-body">Lorem, ipsum.</span>
          <span class="vg-text-h2">Lorem.</span>
        </div>
        <div class="vg-about-item">
          <span class="vg-text-body">Lorem, ipsum.</span>
          <span class="vg-text-h2">Lorem.</span>
        </div>
      </div>
      <div class="vg-about-p">
        <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit ipsam aperiam incidunt praesentium quisquam esse quasi porro, assumenda exercitationem quidem vitae aliquam, iste similique officia, delectus beatae.</p>
        <p class="vg-text-body">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae ullam eum atque cupiditate possimus enim odio! Ea aliquid sequi deserunt ex expedita, accusantium obcaecati. Magni reiciendis quaerat rem minima a voluptates, ab sed molestiae, ratione consequuntur nisi eum impedit esse?</p>
      </div>
    </div>
  </section>
</template>

<script setup>
  import img from '@/assets/images/voltgar-slika-paneli-8.jpg'
</script>

<style scoped>
  #vg-section-about-intro {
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
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-5);
  }

  @media (min-width: 768px) {
    .vg-about-list  {
      grid-template-columns: 1fr 1fr 1fr 1fr;
    }
  }

  .vg-about-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: var(--navy-700) !important;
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
</style>
