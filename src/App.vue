<template>
  <div class="app" :class="{ dark: uiStore.darkMode }">
    <NavBar />
    <main class="container">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import Footer from './components/AppFooter.vue'
import { useUiStore } from './stores/ui'
import { onMounted } from 'vue'

const uiStore = useUiStore()

onMounted(() => {
  uiStore.applyDarkMode()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f8fafc;
  color: #334155;
  line-height: 1.6;
  transition: background 0.3s, color 0.3s;
}

.dark body {
  background: #0f172a;
  color: #e2e8f0;
}

.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  flex: 1;
}

@media (max-width: 768px) {
  .container {
    padding: 1rem 0.5rem;
  }
}
</style>
