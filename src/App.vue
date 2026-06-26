<template>
  <div class="vg-app-wrapper">
    <vg-header :light="light"></vg-header>
    <div class="vg-main-wrapper">
      <main>
        <router-view></router-view>
      </main>
    </div>
    <vg-footer></vg-footer>
  </div>
</template>

<script setup>
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';
  import VgHeader from '@/components/vg-header/vg-header.vue';
  import VgFooter from '@/components/vg-footer/vg-footer.vue';

  const route = useRoute();

  const light = computed(() => {
    return route.meta.light;
  })
</script>

<style>
  .vg-app-wrapper {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  .vg-main-wrapper {
    flex: 1;
  }
</style>
