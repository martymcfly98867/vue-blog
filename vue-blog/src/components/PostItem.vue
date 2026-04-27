<script setup lang="ts">
// Type for post
import type { Post } from '../types/post'

// Router to navigate between pages
import { useRouter } from 'vue-router'

// Store for deleting post
import { usePostStore } from '../stores/postStore'

// Receive post as prop
const props = defineProps<{ post: Post }>()

const router = useRouter()
const store = usePostStore()

// Go to post details page
const goToPost = () => {
  router.push(`/post/${props.post.id}`)
}

// Go to edit page
const editPost = () => {
  router.push(`/edit/${props.post.id}`)
}
</script>

<template>
  <div class="card">
    <!-- Clickable area -->
    <div @click="goToPost" style="cursor:pointer;">
      <h3>{{ post.title }}</h3>
      <p>{{ post.description }}</p>
    </div>

    <!-- Buttons -->
    <div style="display:flex; gap:8px;">
      <button class="btn btn--blue" @click="editPost">
        Edit
      </button>

      <button
        class="btn btn--red"
        @click="store.deletePost(post.id)"
      >
        Delete
      </button>
    </div>
  </div>
</template>