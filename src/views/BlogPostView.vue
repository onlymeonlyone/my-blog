<template>
    <div v-if="post" class="blog-post">
      <div class="post-header">
        <h1>{{ post.title }}</h1>
        <div class="post-meta">
          <span>{{ post.date }}</span>
          <span>作者：{{ post.author }}</span>
        </div>
      </div>
      <img :src="post.cover" :alt="post.title" class="post-cover" />
      <div class="post-content" v-html="post.content"></div>
  
      <CommentSection :post-id="Number(id)" />
  
      <RouterLink to="/blog" class="btn-back">← 返回博客列表</RouterLink>
    </div>
    <div v-else class="not-found">
      <h2>文章不存在</h2>
      <RouterLink to="/blog">返回博客首页</RouterLink>
    </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useBlogStore } from '@/stores/blog'
import { computed } from 'vue'
import CommentSection from '@/components/CommentSection.vue'

const props = defineProps<{
id: string
}>()

const blogStore = useBlogStore()
const post = computed(() => blogStore.getPostById(props.id))
</script>

<style scoped>
.blog-post {
max-width: 800px;
margin: 0 auto;
}

.post-header {
margin-bottom: 1.5rem;
}

.post-header h1 {
font-size: 2rem;
color: #1e293b;
margin-bottom: 1rem;
}

.dark .post-header h1 {
color: #e2e8f0;
}

.post-meta {
display: flex;
gap: 1.5rem;
color: #94a3b8;
font-size: 0.95rem;
}

.dark .post-meta {
color: #64748b;
}

.post-cover {
width: 100%;
height: 400px;
object-fit: cover;
border-radius: 8px;
margin: 2rem 0;
}

.post-content {
margin-bottom: 2rem;
line-height: 1.8;
color: #334155;
}

.dark .post-content {
color: #e2e8f0;
}

.post-content h2 {
color: #1e293b;
margin: 2rem 0 1rem;
padding-bottom: 0.5rem;
border-bottom: 2px solid #e2e8f0;
}

.dark .post-content h2 {
color: #e2e8f0;
border-bottom-color: #334155;
}

.post-content p {
margin-bottom: 1.5rem;
}

.post-content ul {
margin-left: 1.5rem;
margin-bottom: 1.5rem;
}

.post-content li {
margin-bottom: 0.5rem;
}

.btn-back {
display: inline-block;
background: #f1f5f9;
color: #3b82f6;
padding: 0.75rem 1.5rem;
border-radius: 8px;
text-decoration: none;
font-weight: 500;
transition: background 0.2s;
}

.dark .btn-back {
background: #1e293b;
color: #60a5fa;
}

.btn-back:hover {
background: #e2e8f0;
}

.dark .btn-back:hover {
background: #334155;
}

.not-found {
text-align: center;
padding: 4rem 1rem;
}

.not-found h2 {
font-size: 1.8rem;
color: #ef4444;
margin-bottom: 1rem;
}

@media (max-width: 768px) {
.post-cover {
    height: 250px;
}
.post-header h1 {
    font-size: 1.8rem;
}
}
</style>