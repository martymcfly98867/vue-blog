import { createRouter, createWebHistory } from 'vue-router'

// Pages (views)
import HomePage from '../pages/HomePage.vue'
import PostPage from '../pages/PostPage.vue'
import PostFormPage from '../pages/PostFormPage.vue'

// Create router
export const router = createRouter({
  // HTML5 history mode (clean URLs)
  history: createWebHistory(),

  // All routes in app
  routes: [
    {
      path: '/',
      component: HomePage // main page with list
    },
    {
      path: '/post/:id',
      component: PostPage // single post page
    },
    {
      path: '/create',
      component: PostFormPage // create post
    },
    {
      path: '/edit/:id',
      component: PostFormPage // edit post
    }
  ]
})