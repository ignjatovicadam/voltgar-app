<template>
  <header class="vg-d-flex vg-align-center" :class="{ 'light': light }">
    <div class="vg-container vg-d-flex vg-align-center vg-justify-between">
      <div class="vg-header-logo">
        <router-link to="/" class="vg-logo-text">
          VOLTGAR
        </router-link>
      </div>

      <vg-header-nav></vg-header-nav>
      <vg-header-hamburger :open="open" @click="open = !open"></vg-header-hamburger>
      <vg-header-mobile-menu :open="open"></vg-header-mobile-menu>
    </div>
  </header>
</template>

<script setup>
  import { ref } from 'vue';
  import VgHeaderNav from './vg-header-nav.vue';
  import VgHeaderHamburger from './vg-header-hamburger.vue';
  import VgHeaderMobileMenu from './vg-header-mobile-menu.vue';

  defineProps({
    light: {
      type: Boolean,
      default: true,
    }
  })

  const open = ref(false);
</script>

<style scoped>
  header {
    position: absolute;
    width: 100%;
    top: 0;
    height: 72px;
  }

  header.light {
    background-color: white;

    .vg-logo-text {
      color: var(--navy-700);
    }

    .vg-logo-text:hover {
      color: var(--accent-hover);
    }
  }

  .vg-logo-text {
    font-family: var(--font-heading);
    font-weight: var(--fw-600);
    font-size: 25px;
    letter-spacing: var(--ls-wide);
    color: white;
    text-decoration: none;
  }

  .vg-logo-text:hover {
    color: var(--accent-hover);
  }
</style>
