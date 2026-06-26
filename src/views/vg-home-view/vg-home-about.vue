<template>
  <section id="vg-section-about" class="vg-section-py">
    <div class="vg-container">
      <div class="vg-about-content">
        <h2 class="vg-text-h2">Lorem ipsum dolor sit</h2>
        <div class="vg-about-text">
          <p class="vg-text-body">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perferendis, facere inventore. Corrupti veritatis tempora odit animi vitae? Commodi, veritatis maxime</p>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus itaque dolore tenetur, magnam officia cupiditate placeat reprehenderit cum ex amet!</p>
          <router-link to="/" class="vg-link">Read more</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
  #vg-section-about {
    background-color: white;
  }
  
  .vg-about-content {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  @media (min-width: 768px) {
    .vg-about-content {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  .vg-about-text {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    max-width: 550px;
  }
</style>
