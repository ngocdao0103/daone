import { createWebHistory, createRouter } from 'vue-router'

import DefaultLayout from '../pages/client/DefaultLayout.vue'
import Home from '../pages/client/Home.vue'
import About from '../pages/client/About.vue'
import Product from '../pages/client/Product.vue'
import ProductDetail from '../pages/client/ProductDetail.vue'
import Contact from '../pages/client/Contact.vue'
import Categories from '../pages/client/Categories.vue'
import Cart from '../pages/client/Cart.vue'
import Register from '../pages/client/Register.vue'
import Profile from '../pages/client/Profile.vue'
import Login from '../pages/login.vue'
import AdminLayout from '../pages/admin/AdminLayout.vue'
import Dashboard from '../pages/admin/Dashboard.vue'
import List from '../pages/admin/category/List.vue'
import Add from '../pages/admin/category/Add.vue'
import Edit from '../pages/admin/category/Edit.vue'
import ProductAdmin from '../pages/admin/product/List.vue'
import AdminCategories from '../pages/admin/Categories.vue'
import Users from '../pages/admin/Users.vue'
import Posts from '../pages/admin/Posts.vue'
import Comments from '../pages/admin/Comments.vue'
import Orders from '../pages/admin/Orders.vue'

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: '/', component: Home },
      { path: '/about', component: About },
      { path: '/products', component: Product },
      { path: '/products/:id', component: ProductDetail },
      { path: '/contact', component: Contact },
      { path: '/categories', component: Categories },
      { path: '/cart', component: Cart },
      { path: '/register', component: Register },
      { path: '/profile', component: Profile },
    ],
  },

  {
    path: '/login',
    component: Login,
  },

  {
    path: '/admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        component: Dashboard,
      },
      {
        path: 'categories',
        component: AdminCategories,
      },
      {
        path: 'categorylist',
        component: List,
      },
      {
        path: 'categoryadd',
        component: Add,
      },
      {
        path: 'categoryedit/:id?',
        component: Edit,
      },
      {
        path: 'product',
        component: ProductAdmin,
      },
      {
        path: 'users',
        component: Users,
      },
      {
        path: 'posts',
        component: Posts,
      },
      {
        path: 'comments',
        component: Comments,
      },
      {
        path: 'orders',
        component: Orders,
      },
    ],
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})