<template>
  <div class="first bg-body-secondary">
    <NavBar />
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import NavBar from "./NavBar.vue";
</script>
