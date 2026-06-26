<template>
  <section id="vg-section-steps" class="vg-section-py">
    <div class="vg-container vg-d-flex vg-flex-dir-cl vg-gap-8">
      <h2 class="vg-text-h2">Lorem, ipsum dolor</h2>
      <div class="vg-step-list vg-d-flex vg-flex-dir-cl vg-gap-8">
        <div class="vg-step-list-item">
          <div>
            <h3 class="vg-text-h3">Lorem ipsum dolor sit.</h3>
            <span class="vg-text-sub">Lorem ipsum dolor sit amet consectetur.</span>
          </div>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae eos dolorum quos consequuntur expedita provident quisquam voluptatem perferendis doloribus est?</p>
        </div>
        <div class="vg-step-list-item">
          <div>
            <h3 class="vg-text-h3">Lorem ipsum dolor sit.</h3>
            <span class="vg-text-sub">Lorem ipsum dolor sit amet consectetur.</span>
          </div>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae eos dolorum quos consequuntur expedita provident quisquam voluptatem perferendis doloribus est?</p>
        </div>
        <div class="vg-step-list-item">
          <div>
            <h3 class="vg-text-h3">Lorem ipsum dolor sit.</h3>
            <span class="vg-text-sub">Lorem ipsum dolor sit amet consectetur.</span>
          </div>
          <p class="vg-text-body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae eos dolorum quos consequuntur expedita provident quisquam voluptatem perferendis doloribus est?</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
  #vg-section-steps {
    background-color: #1A2B40;
  }

  .vg-text-h2, .vg-text-h3 {
    color: var(--gray-200);
  }

  .vg-step-list-item {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    padding-block: var(--space-5);
  }

  p {
    font-weight: var(--fw-500);
    color: #9C9C9C;
  }

  @media (min-width: 768px) {
    .vg-step-list-item {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
    }

    p {
      flex-basis: 50%;
    }
  }
</style>
