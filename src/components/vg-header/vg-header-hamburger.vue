<template>
  <div class="vg-d-flex vg-align-center vg-justify-center vg-hide-on-larger">
    <div :class="['vg-hamburger', { 'vg--open': open }]">
      <span></span>
      <span></span>
      <span></span>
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
.vg-hamburger {
  width: 20px;
  height: 20px;
  transition: all 0.3s ease;
  position: relative;
}

.vg-hamburger span {
  position: absolute;
  right: 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: white;
  transition: all 0.3s ease;
}

.vg-hamburger span:nth-child(1) {
  top: 2px;
}

.vg-hamburger span:nth-child(2) {
  top: 7px;
}

.vg-hamburger span:nth-child(3) {
  top: 12px;
  width: 10px;
}

.vg-hamburger.vg--open span:nth-child(1) {
  top: 50%;
  transform: translateY(-50%) rotateZ(-135deg);
}

.vg-hamburger.vg--open span:nth-child(2) {
  right: 50%;
  width: 0;
}

.vg-hamburger.vg--open span:nth-child(3) {
  top: 50%;
  width: 100%;
  transform: translateY(-50%) rotateZ(135deg);
}
</style>
