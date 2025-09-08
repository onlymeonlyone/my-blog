import { defineStore } from 'pinia'
import { BlogPost, Comment } from '@/types/blog'

export const useBlogStore = defineStore('blog', {
  state: () => ({
    posts: [
      {
        id: 1,
        title: '我的第一篇博客',
        excerpt: '这是我的第一篇博客文章，记录了我学习 Vue 3 的心路历程。',
        content: `
          <h2>欢迎来到我的博客</h2>
          <p>在这里，我会分享前端开发、Vue 3、算法、生活感悟等内容。</p>
          <p>Vue 3 的组合式 API 真的太棒了！搭配 Pinia，状态管理变得如此清晰。</p>
          <p>希望我的分享能帮助到你 😊</p>
        `,
        date: '2025-04-01',
        author: '博主小明',
        cover: 'https://picsum.photos/id/1015/800/400'
      },
      {
        id: 2,
        title: 'Pinia 状态管理入门',
        excerpt: '为什么 Pinia 是 Vue 3 的最佳搭档？本文带你快速上手。',
        content: `
          <h2>什么是 Pinia？</h2>
          <p>Pinia 是 Vue 官方推荐的状态管理库，替代了 Vuex。</p>
          <p>优点：</p>
          <ul>
            <li>类型安全（完美支持 TypeScript）</li>
            <li>模块化设计</li>
            <li>Devtools 支持</li>
            <li>轻量、直观、易学</li>
          </ul>
          <p>推荐所有新项目使用 Pinia！</p>
        `,
        date: '2025-04-05',
        author: '博主小明',
        cover: 'https://picsum.photos/id/1016/800/400'
      },
      {
        id: 3,
        title: 'Vite：下一代前端构建工具',
        excerpt: '告别 Webpack，拥抱闪电般快速的开发体验。',
        content: `
          <h2>为什么选择 Vite？</h2>
          <p>Vite 利用原生 ES 模块，实现秒级启动和热更新。</p>
          <p>特性：</p>
          <ul>
            <li>⚡ 极速冷启动</li>
            <li>🔥 瞬时热更新</li>
            <li>📦 丰富的插件生态</li>
            <li>🛠️ 支持 Vue、React、Svelte 等</li>
          </ul>
          <p>一旦使用，再也回不去 Webpack 了！</p>
        `,
        date: '2025-04-10',
        author: '博主小明',
        cover: 'https://picsum.photos/id/1018/800/400'
      }
    ] as BlogPost[],
    comments: [
      {
        id: 1,
        postId: 1,
        author: '读者A',
        content: '写得真好！期待下一篇！',
        date: '2025-04-02'
      },
      {
        id: 2,
        postId: 1,
        author: '读者B',
        content: 'Vue 3 + Pinia 确实香！',
        date: '2025-04-03'
      }
    ] as Comment[]
  }),
  getters: {
    getPostById: (state) => {
      return (id: string | number): BlogPost | undefined => {
        return state.posts.find(post => post.id === Number(id))
      }
    },
    getCommentsByPostId: (state) => {
      return (postId: number): Comment[] => {
        return state.comments.filter(comment => comment.postId === postId)
      }
    },
    recentPosts: (state) => {
      return [...state.posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }
  },
  actions: {
    addComment(postId: number, author: string, content: string) {
      const newComment: Comment = {
        id: Date.now(),
        postId,
        author,
        content,
        date: new Date().toISOString().split('T')[0]
      }
      this.comments.push(newComment)
    }
  }
})
