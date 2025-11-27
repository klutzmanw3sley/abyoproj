import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import AboutUs from '../components/AboutUs.vue'
import ContactUs from '../components/ContactUs.vue'
import Login from '../components/Login.vue'
import SignUp from '../components/SignUp.vue'
import Student from '../components/Student.vue'
import Staff from '../components/Staff.vue'
import Admin from '../components/Admin.vue'
import Visitor from '@/components/Visitor.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
       {
      name:'home',
      path:'/',
      component:Home
    },
       {
      name:'contactus',
      path:'/contactus',
      component:ContactUs
    },
       {
      name:'aboutus',
      path:'/aboutus',
      component:AboutUs
    },


    {
  path: '/student',
  name: 'student',
  component:Student
},
{
  path: '/staff',
  name: 'staff',
  component: Staff
},
{
  path: '/admin',
  name: 'admin',
  component: Admin
},
       {
      name:'login',
      path:'/login',
      component:Login
    },
       {
      name:'signup',
      path:'/signup',
      component:SignUp
    },
    {
      name:'visitor',
      path:'/visitor',
      component:Visitor
    }
  ],
})

export default router
