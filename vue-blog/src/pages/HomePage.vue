<script setup lang="ts">
import { usePostStore } from '../stores/postStore'
import { useRouter } from 'vue-router'
import PostItem from '../components/PostItem.vue'

// Access global store
const store = usePostStore()

// Router for navigation
const router = useRouter()
</script>

<template>
  <div class="container">

    <!-- Create button -->
    <button
      class="btn btn--green"
      @click="router.push('/create')"
    >
      Create Post
    </button>

    <!-- Search input -->
    <input
      v-model="store.search"
      placeholder="Search..."
      class="input"
    />

    <!-- Posts grid -->
    <div class="grid">
      <PostItem
        v-for="post in store.filteredPosts"
        :key="post.id"
        :post="post"
      />
    </div>

  </div>
</template>