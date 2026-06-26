import { createRouter, createWebHistory } from 'vue-router'
import VgHomeView from '@/views/vg-home-view/vg-home-view.vue'
import VgReferencesView from '@/views/vg-references-view/vg-references-view.vue'
import VgContactView from '@/views/vg-contact-view/vg-contact-view.vue'
import VgServicesView from '@/views/vg-services-view/vg-services-view.vue'
import VgAboutView from '@/views/vg-about-view/vg-about-view.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: VgHomeView,
      meta: {
        light: false,
      }
    },
    {
      path: '/reference',
      name: 'references',
      component: VgReferencesView
    },
    {
      path: '/kontakt',
      name: 'contact',
      component: VgContactView
    },
    {
      path: '/usluge',
      name: 'services',
      component: VgServicesView
    },
    {
      path: '/o-nama',
      name: 'about',
      component: VgAboutView,
    }
  ],
})

export default router
