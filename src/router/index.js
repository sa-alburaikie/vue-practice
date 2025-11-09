import { createRouter, createWebHistory } from 'vue-router'
import MyMain from '@/views/MyMain.vue'
import About from '@/views/About.vue'
import MyForm from '@/views/MyForm.vue'
import ApiForm from '@/views/ApiView.vue'
import FilterView from '@/views/FilterView.vue'
import ProfilePage from '@/views/ProfilePage.vue'
import MyLearning from '@/views/MyLearning.vue'
import MyWishlist from '@/views/MyWishlist.vue'
import NotFound from '@/views/NotFound.vue'
import Provide from '@/views/Provide.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: MyMain,
      meta: {
        title: 'Home',
      },
    },
    {
      path: '/about',
      name: 'about',
      component: About,
      meta: {
        title: 'About',
      },
    },
    {
      path: '/form',
      name: 'form',
      component: MyForm,
      meta: {
        title: 'Form',
      },
    },
    {
      path: '/api-form',
      name: 'api-form',
      component: ApiForm,
      meta: {
        title: 'Students',
      },
    },
    {
      path: '/filter-products',
      name: 'filter-products',
      component: FilterView,
      meta: {
        title: 'Product-filters',
      },
    },
    {
      path: '/profile/:userId',
      name: 'profile',
      component: ProfilePage,
      meta: {
        title: 'Profile',
      },
      children: [
        {
          name: 'my-learning',
          path: 'my-learning',
          component: MyLearning,
        },
        {
          name: 'my-wishlist',
          path: 'my-wishlist',
          component: MyWishlist,
        },
      ],
    },
    {
      path: "/provide-inject",
      name: 'provide-inject',
      component: Provide,
      meta: {
        title: 'Provide',
      },
    },
    {
      path: "/:pathMatch(.*)*",
      name: 'not-found',
      component: NotFound,
    },
  ],
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title
  next()
})

export default router
