<template>
    <nav class="navbar">
      <div class="nav-container">
        <RouterLink to="/" class="logo">MyBlog</RouterLink>
        <div class="nav-right">
          <div class="nav-links">
            <RouterLink to="/">首页</RouterLink>
            <RouterLink to="/blog">博客</RouterLink>
            <RouterLink to="/about">关于</RouterLink>
          </div>
          <button @click="toggleDark" class="dark-toggle" :aria-label="uiStore.darkMode ? '切换到浅色模式' : '切换到暗黑模式'">
            <span v-if="uiStore.darkMode">☀️</span>
            <span v-else>🌙</span>
          </button>
        </div>
      </div>
    </nav>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useUiStore } from '@/stores/ui'

const uiStore = useUiStore()

const toggleDark = () => {
uiStore.toggleDarkMode()
}
</script>

<style scoped>
.navbar {
background: white;
box-shadow: 0 2px 10px rgba(0,0,0,0.05);
position: sticky;
top: 0;
z-index: 100;
}

.dark .navbar {
background: #1f2937;
box-shadow: 0 2px 10px rgba(0,0,0,0.3);
}

.nav-container {
max-width: 1200px;
margin: 0 auto;
display: flex;
justify-content: space-between;
align-items: center;
padding: 1rem 1.5rem;
}

.logo {
font-size: 1.5rem;
font-weight: 700;
color: #3b82f6;
text-decoration: none;
}

.dark .logo {
color: #60a5fa;
}

.nav-right {
display: flex;
align-items: center;
gap: 1rem;
}

.nav-links {
display: flex;
gap: 2rem;
}

.nav-links a {
text-decoration: none;
color: #475569;
font-weight: 500;
transition: color 0.2s;
padding: 0.5rem 0;
position: relative;
}

.dark .nav-links a {
color: #cbd5e1;
}

.nav-links a:hover {
color: #3b82f6;
}

.dark .nav-links a:hover {
color: #60a5fa;
}

.nav-links a::after {
content: '';
position: absolute;
bottom: 0;
left: 0;
width: 0;
height: 2px;
background: #3b82f6;
transition: width 0.3s;
}

.dark .nav-links a::after {
background: #60a5fa;
}

.nav-links a:hover::after {
width: 100%;
}

.dark-toggle {
background: none;
border: none;
font-size: 1.5rem;
cursor: pointer;
color: #475569;
transition: color 0.2s;
}

.dark .dark-toggle {
color: #cbd5e1;
}

.dark-toggle:hover {
color: #3b82f6;
}

.dark .dark-toggle:hover {
color: #60a5fa;
}

@media (max-width: 768px) {
.nav-container {
    padding: 1rem;
}
.nav-links {
    gap: 1rem;
}
}
</style>