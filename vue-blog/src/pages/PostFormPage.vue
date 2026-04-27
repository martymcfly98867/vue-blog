<script setup lang="ts">
// Router composables
import { useRoute, useRouter } from 'vue-router'

// Global store (Pinia)
import { usePostStore } from '../stores/postStore'

// VeeValidate composable for form handling
import { useForm } from 'vee-validate'

// Yup = library for validation rules
import * as yup from 'yup'

const store = usePostStore()
const router = useRouter()
const route = useRoute()

// Check if page is edit or create
// Example:
// /create → false
// /edit/1 → true
const isEdit = route.path.includes('edit')

// Get id from URL (string → number)
const id = Number(route.params.id)

// If editing → find existing post
const existing = isEdit ? store.getPostById(id) : null

// Validation rules (schema)
// Yup defines what is valid input
const schema = yup.object({
  // Title: required, max 12 chars
  title: yup.string().max(12).required(),

  // Description: required, max 50 chars
  description: yup.string().max(50).required(),
})

/*
useForm = main VeeValidate function

It:
- connects validation schema
- manages form state
- handles submission
*/
const { handleSubmit, defineField } = useForm({
  validationSchema: schema,

  // Initial values (important for edit mode)
  initialValues: {
    title: existing?.title || '',
    description: existing?.description || '',
  },
})

/*
defineField connects form fields to VeeValidate

It returns reactive values that work with validation
*/
const [title] = defineField('title')
const [description] = defineField('description')

/*
handleSubmit wraps your submit function

It:
1. Validates form using schema
2. If valid → runs your function
3. If invalid → stops and shows errors
*/
const onSubmit = handleSubmit(values => {

  // values = validated form data
  // example:
  // { title: "Hello", description: "Test" }

  if (isEdit && existing) {
    // Update existing post
    store.updatePost({
      id,
      ...values,
    })
  } else {
    // Create new post
    store.addPost({
      id: Date.now(), // simple unique id
      ...values,
    })
  }

  // Redirect to home page
  router.push('/')
})
</script>

<template>
  <!-- Form element -->
  <!-- @submit triggers validation + submit -->
  <form @submit="onSubmit" class="container">

    <!-- Title field -->
    <!-- v-model binds input to VeeValidate field -->
    <input
      v-model="title"
      placeholder="Title"
      class="input"
    />

    <!-- Description field -->
    <textarea
      v-model="description"
      placeholder="Description"
      class="input"
    />

    <!-- Submit button -->
    <button type="submit" class="btn btn--green">
      Save
    </button>

  </form>
</template>