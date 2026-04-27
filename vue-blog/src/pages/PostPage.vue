<script setup lang="ts">
import { useRoute } from 'vue-router'
import { usePostStore } from '../stores/postStore'

// Access route params (id)
const route = useRoute()

// Access store
const store = usePostStore()

// Get post using id from URL
const post = store.getPostById(Number(route.params.id))
</script>

<template>
  <div class="container">
    <h1>{{ post?.title }}</h1>
    <p>{{ post?.description }}</p>
  </div>
</template>