<template>
  <nav class="vg-hide-on-mobile">
    <ul class="vg-d-flex vg-align-center vg-gap-6">
      <li>
        <router-link to="/" class="vg-nav-link">Home</router-link>
      </li>
      <li>
        <router-link to="/o-nama" class="vg-nav-link">O nama</router-link>
      </li>
      <li>
        <router-link to="/usluge" class="vg-nav-link">Usluge</router-link>
      </li>
      <li>
        <router-link to="/reference" class="vg-nav-link">Reference</router-link>
      </li>
      <li>
        <router-link to="/kontakt" class="vg-button vg--primary">Kontakt</router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup></script>

<style scoped>
  header.light .vg-nav-link {
    color: var(--navy-700);
  }

  ul {
    list-style: none;
  }

  .vg-nav-link {
    font-family: var(--font-body);
    font-size: var(--fs-s);
    font-weight: var(--fw-500);
    line-height: var(--lh-body);
    letter-spacing: var(--ls-wide);
    color: var(--gray-200);
    text-decoration: none;
  }

  .vg-nav-link:hover, header.light .vg-nav-link:hover {
    color: var(--accent-hover);
  }
</style>
