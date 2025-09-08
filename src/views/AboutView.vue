<template>
    <div class="about">
      <div class="about-container">
        <h1>关于我</h1>
        <div class="profile">
          <div class="avatar">
            <img src="https://picsum.photos/id/1027/200/200" alt="博主头像" />
          </div>
          <div class="info">
            <h2>博主小明</h2>
            <p>前端工程师 · Vue.js 爱好者 · 终身学习者</p>
            <p>热爱开源，喜欢分享技术与生活感悟。希望通过博客记录成长，也帮助他人。</p>
            <div class="skills">
              <h3>技术栈</h3>
              <div class="skill-tags">
                <span>Vue 3</span>
                <span>Pinia</span>
                <span>Vite</span>
                <span>TypeScript</span>
                <span>Tailwind CSS</span>
                <span>Node.js</span>
              </div>
            </div>
          </div>
        </div>
  
        <div class="contact">
          <h2>联系我</h2>
          <p>📧 email@example.com</p>
          <p>🐙 <a href="https://github.com/yourname" target="_blank">GitHub</a></p>
          <p>🐦 <a href="https://twitter.com/yourname" target="_blank">Twitter</a></p>
        </div>
      </div>
    </div>
</template>

<style scoped>
.about {
padding: 2rem 0;
}

.about-container {
max-width: 800px;
margin: 0 auto;
}

.about-container h1 {
text-align: center;
font-size: 2.2rem;
margin-bottom: 3rem;
color: #1e293b;
}

.profile {
display: flex;
align-items: center;
gap: 3rem;
margin-bottom: 4rem;
background: white;
padding: 2.5rem;
border-radius: 16px;
box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.avatar img {
width: 150px;
height: 150px;
border-radius: 50%;
object-fit: cover;
border: 4px solid #f1f5f9;
}

.info h2 {
font-size: 1.8rem;
margin-bottom: 0.5rem;
color: #1e293b;
}

.info p {
color: #64748b;
margin-bottom: 1.5rem;
line-height: 1.7;
}

.skills h3 {
font-size: 1.3rem;
margin-bottom: 1rem;
color: #334155;
}

.skill-tags {
display: flex;
flex-wrap: wrap;
gap: 0.75rem;
}

.skill-tags span {
background: #dbeafe;
color: #1d4ed8;
padding: 0.5rem 1rem;
border-radius: 9999px;
font-size: 0.9rem;
font-weight: 500;
}

.contact {
background: white;
padding: 2.5rem;
border-radius: 16px;
box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.contact h2 {
font-size: 1.8rem;
margin-bottom: 1.5rem;
color: #1e293b;
}

.contact p {
font-size: 1.1rem;
margin-bottom: 0.75rem;
color: #475569;
}

.contact a {
color: #3b82f6;
text-decoration: none;
}

.contact a:hover {
text-decoration: underline;
}

.skill-tags span {
  /* 添加过渡效果 */
  transition: all 0.2s ease;
}

.skill-tags span:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.dark .skill-tags span:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

@media (max-width: 768px) {
.profile {
    flex-direction: column;
    text-align: center;
    gap: 2rem;
    padding: 2rem;
}
.contact {
    padding: 2rem;
}
}
</style>