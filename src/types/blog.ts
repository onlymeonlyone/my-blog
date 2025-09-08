export interface BlogPost {
    id: number
    title: string
    excerpt: string
    content: string
    date: string
    author: string
    cover: string
  }
  
export interface Comment {
id: number
postId: number
author: string
content: string
date: string
}
