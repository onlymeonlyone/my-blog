<template>
    <div class="home">
      <div class="hero">
        <h1>欢迎来到我的博客</h1>
        <p class="subtitle">分享前端技术、生活感悟与成长点滴</p>
        <RouterLink to="/blog" class="btn-primary">阅读最新文章</RouterLink>
      </div>
  
      <div class="section">
        <h2>最新文章</h2>
        <div class="post-grid">
          <div v-for="post in recentPosts.slice(0, 3)" :key="post.id" class="post-card">
            <img :src="post.cover" :alt="post.title" class="post-cover" />
            <div class="post-content">
              <h3>{{ post.title }}</h3>
              <p class="excerpt">{{ post.excerpt }}</p>
              <div class="post-meta">
                <span>{{ post.date }}</span>
                <RouterLink :to="`/blog/${post.id}`" class="read-more">阅读全文 →</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useBlogStore } from '../stores/blog'
import { computed } from 'vue'

const blogStore = useBlogStore()
const recentPosts = computed(() => blogStore.recentPosts)
</script>

<style scoped>
.hero {
text-align: center;
padding: 4rem 1rem;
background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
color: white;
border-radius: 12px;
margin-bottom: 3rem;
}

.hero h1 {
font-size: 2.5rem;
margin-bottom: 1rem;
}

.subtitle {
font-size: 1.2rem;
margin-bottom: 2rem;
opacity: 0.9;
}

.btn-primary {
display: inline-block;
background: white;
color: #3b82f6;
padding: 0.75rem 2rem;
border-radius: 8px;
font-weight: 600;
text-decoration: none;
transition: transform 0.2s, box-shadow 0.2s;
}

.btn-primary:hover {
transform: translateY(-2px);
box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.section {
margin-bottom: 3rem;
}

.section h2 {
font-size: 1.8rem;
margin-bottom: 2rem;
text-align: center;
color: #1e293b;
}

.post-grid {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 2rem;
}

.post-card {
background: white;
border-radius: 12px;
overflow: hidden;
box-shadow: 0 4px 6px rgba(0,0,0,0.05);
transition: transform 0.3s, box-shadow 0.3s;
}

.post-card:hover {
transform: translateY(-5px);
box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.post-cover {
width: 100%;
height: 200px;
object-fit: cover;
}

.post-content {
padding: 1.5rem;
}

.post-content h3 {
font-size: 1.3rem;
margin-bottom: 0.75rem;
color: #1e293b;
}

.excerpt {
color: #64748b;
margin-bottom: 1rem;
line-height: 1.5;
}

.post-meta {
display: flex;
justify-content: space-between;
align-items: center;
font-size: 0.9rem;
color: #94a3b8;
}

.read-more {
color: #3b82f6;
text-decoration: none;
font-weight: 500;
}

.read-more:hover {
text-decoration: underline;
}

.hero {
  background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 50%, #0ea5e9 100%);
}

@media (max-width: 768px) {
.hero {
    padding: 2rem 1rem;
}
.hero h1 {
    font-size: 2rem;
}
}
</style>