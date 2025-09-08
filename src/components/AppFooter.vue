<template>
    <footer class="footer">
      <div class="footer-container">
        <p>© 2025 MyBlog. 用心记录，分享成长。</p>
        <div class="footer-links">
          <a href="#">隐私政策</a>
          <a href="#">联系我</a>
        </div>
      </div>
    </footer>
</template>

<style scoped>
.footer {
background: #1e293b;
color: #cbd5e1;
padding: 2rem 0 1rem;
margin-top: 3rem;
}

.dark .footer {
background: #0f172a;
}

.footer-container {
max-width: 1200px;
margin: 0 auto;
padding: 0 1rem;
display: flex;
flex-direction: column;
align-items: center;
gap: 1rem;
}

.footer-links {
display: flex;
gap: 1.5rem;
}

.footer-links a {
color: #94a3b8;
text-decoration: none;
transition: color 0.2s;
}

.dark .footer-links a {
color: #64748b;
}

.footer-links a:hover {
color: #e2e8f0;
}

@media (max-width: 768px) {
.footer-container {
    text-align: center;
}
}
</style>