<script setup>

</script>

<template>

  <RouterView v-slot="{ Component, route }">
    <component :is="Component" :key="route.path" />
  </RouterView>

</template>

<style>

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #000000;
}

#app {
  width: 100%;
  height: 100vh;
  min-height: 100%;
  background: #000000;
}

</style>
