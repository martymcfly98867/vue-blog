import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Post } from '../types/post'

// defineStore creates a global store
export const usePostStore = defineStore('posts', () => {

  // Reactive array of posts
  const posts = ref<Post[]>([
    { id: 1, title: 'Hello', description: 'First post' }
  ])

  // Search input value
  const search = ref('')

  // Computed = automatically updates when posts/search change
  const filteredPosts = computed(() =>
    posts.value.filter(post =>
      post.title.toLowerCase().includes(search.value.toLowerCase())
    )
  )

  // Add new post (to TOP of list)
  const addPost = (post: Post) => {
    posts.value.unshift(post)
  }

  // Remove post by id
  const deletePost = (id: number) => {
    posts.value = posts.value.filter(post => post.id !== id)
  }

  // Update existing post
  const updatePost = (updated: Post) => {
    posts.value = [
      updated,
      ...posts.value.filter(post => post.id !== updated.id)
    ]
  }

  // Get single post by id
  const getPostById = (id: number) => {
    return posts.value.find(post => post.id === id)
  }

  // What we expose to components
  return {
    posts,
    search,
    filteredPosts,
    addPost,
    deletePost,
    updatePost,
    getPostById
  }
})