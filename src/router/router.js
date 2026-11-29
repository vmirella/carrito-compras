import { createRouter, createWebHashHistory } from 'vue-router'

const DetalleProducto = () => import('@/views/DetalleProducto.vue')
const Products = () => import('@/views/Products.vue')
const Login = () => import('@/views/Login.vue')
const Home = () => import('@/views/Home.vue')
const Cart = () => import('@/views/Cart.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/products',
    name: 'Products',
    component: Products
  },
  {
    path: '/detailproducts',
    name: 'DetalleProducto',
    component: DetalleProducto
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
