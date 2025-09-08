<template>
    <div class="comment-section">
      <h3>评论 ({{ comments.length }})</h3>
      <div v-for="comment in comments" :key="comment.id" class="comment-item">
        <div class="comment-header">
          <strong>{{ comment.author }}</strong>
          <span class="comment-date">{{ comment.date }}</span>
        </div>
        <p class="comment-content">{{ comment.content }}</p>
      </div>
  
      <div class="comment-form">
        <h4>发表评论</h4>
        <input v-model="author" placeholder="你的名字" class="input-field" />
        <textarea v-model="content" placeholder="写下你的想法..." class="textarea-field"></textarea>
        <button @click="submitComment" class="btn-primary" :disabled="!author || !content">提交评论</button>
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useBlogStore } from '@/stores/blog'

const props = defineProps<{
postId: number
}>()

const blogStore = useBlogStore()
const comments = computed(() => blogStore.getCommentsByPostId(props.postId))

const author = ref('')
const content = ref('')

const submitComment = () => {
if (!author.value.trim() || !content.value.trim()) return
blogStore.addComment(props.postId, author.value.trim(), content.value.trim())
author.value = ''
content.value = ''
}
</script>

<style scoped>
.comment-section {
margin-top: 3rem;
padding-top: 2rem;
border-top: 2px solid #e2e8f0;
}

.dark .comment-section {
border-top-color: #334155;
}

.comment-section h3 {
font-size: 1.5rem;
margin-bottom: 1.5rem;
color: #1e293b;
}

.dark .comment-section h3 {
color: #e2e8f0;
}

.comment-item {
background: #f8fafc;
padding: 1.25rem;
border-radius: 8px;
margin-bottom: 1rem;
}

.dark .comment-item {
background: #1e293b;
}

.comment-header {
display: flex;
justify-content: space-between;
margin-bottom: 0.5rem;
}

.comment-header strong {
color: #334155;
}

.dark .comment-header strong {
color: #e2e8f0;
}

.comment-date {
color: #94a3b8;
font-size: 0.9rem;
}

.comment-content {
color: #475569;
line-height: 1.6;
}

.dark .comment-content {
color: #cbd5e1;
}

.comment-form {
margin-top: 2rem;
}

.comment-form h4 {
font-size: 1.25rem;
margin-bottom: 1rem;
color: #1e293b;
}

.dark .comment-form h4 {
color: #e2e8f0;
}

.input-field,
.textarea-field {
width: 100%;
padding: 0.75rem;
margin-bottom: 1rem;
border: 1px solid #cbd5e1;
border-radius: 6px;
font-family: inherit;
font-size: 1rem;
}

.dark .input-field,
.dark .textarea-field {
background: #0f172a;
border-color: #334155;
color: #e2e8f0;
}

.textarea-field {
min-height: 100px;
resize: vertical;
}

.btn-primary {
background: #3b82f6;
color: white;
border: none;
padding: 0.75rem 1.5rem;
border-radius: 6px;
cursor: pointer;
font-weight: 500;
transition: background 0.2s;
}

.btn-primary:hover:not(:disabled) {
background: #2563eb;
}

.btn-primary:disabled {
opacity: 0.6;
cursor: not-allowed;
}

.input-field:focus,
.textarea-field:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.dark .input-field:focus,
.dark .textarea-field:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
}
</style>