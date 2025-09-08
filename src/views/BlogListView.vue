<template>
    <div class="blog-list">
      <h1>博客文章</h1>
      <div class="post-list">
        <div v-for="post in posts" :key="post.id" class="post-item">
          <RouterLink :to="`/blog/${post.id}`" class="post-link">
            <img :src="post.cover" :alt="post.title" class="post-image" />
            <div class="post-info">
              <h2>{{ post.title }}</h2>
              <p class="post-excerpt">{{ post.excerpt }}</p>
              <div class="post-footer">
                <span class="post-date">{{ post.date }}</span>
                <span class="post-author">by {{ post.author }}</span>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useBlogStore } from '../stores/blog'
import { computed } from 'vue'

const blogStore = useBlogStore()
const posts = computed(() => blogStore.posts)
</script>

<style scoped>
.blog-list {
max-width: 800px;
margin: 0 auto;
}

.blog-list h1 {
text-align: center;
font-size: 2.2rem;
margin-bottom: 2.5rem;
color: #1e293b;
}

.post-list {
display: flex;
flex-direction: column;
gap: 2rem;
}

.post-item {
background: white;
border-radius: 12px;
overflow: hidden;
box-shadow: 0 4px 6px rgba(0,0,0,0.05);
transition: transform 0.2s;
}

.post-item:hover {
transform: translateY(-3px);
}

.post-link {
display: flex;
text-decoration: none;
color: inherit;
}

.post-image {
width: 250px;
height: 200px;
object-fit: cover;
}

.post-info {
padding: 1.5rem;
flex: 1;
display: flex;
flex-direction: column;
justify-content: space-between;
}

.post-info h2 {
font-size: 1.4rem;
margin-bottom: 0.75rem;
color: #1e293b;
}

.post-excerpt {
color: #64748b;
margin-bottom: 1rem;
line-height: 1.6;
}

.post-footer {
display: flex;
justify-content: space-between;
font-size: 0.9rem;
color: #94a3b8;
}

.post-author {
font-weight: 500;
}

.post-item {
  /* 修改过渡属性 */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.post-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.dark .post-item:hover {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

@media (max-width: 768px) {
.post-link {
    flex-direction: column;
}
.post-image {
    width: 100%;
    height: 200px;
}
}
</style>