<template>
  <div class="vg-mobile-menu vg-hide-on-larger" :class="{ 'vg--open': open }">
    <div class="vg-container">
      <ul>
        <li>
          <router-link to="/" class="vg-nav-link">Home</router-link>
        </li>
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
  </div>
</template>

<script setup>
  defineProps({
    open: {
      default: false
    }
  })
</script>

<style scoped>
  .vg-mobile-menu {
    position: absolute;
    left: 0;
    top: 72px;
    width: 100%;
    z-index: var(--z-sticky);
    overflow: hidden;
    max-height: 0;
    transition: max-height 0.4s ease;
    background: white;
  }

  .vg-mobile-menu.vg--open {
    max-height: 600px;
  }

  ul {
    list-style: none;
    padding-block: var(--space-5)
  }

  li {
    padding-block: var(--space-3)
  }

  .vg-nav-link {
    font-family: var(--font-body);
    font-size: var(--fs-s);
    font-weight: var(--fw-500);
    line-height: var(--lh-body);
    letter-spacing: var(--ls-wide);
    color: var(--navy-700);
    text-decoration: none;
    transition: color 0.3s ease-in-out;
  }
</style>
