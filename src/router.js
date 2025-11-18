import { createRouter, createWebHistory } from 'vue-router';
import ContactListView from './views/ContactListView.vue';
import ContactDetailView from './views/ContactDetailView.vue';
import ContactFormView from './views/ContactFormView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: ContactListView
  },
  {
    path: '/contacts/new',
    name: 'new-contact',
    component: ContactFormView,
    props: { mode: 'create' }
  },
  {
    path: '/contacts/:id',
    name: 'contact-detail',
    component: ContactDetailView,
    props: true
  },
  {
    path: '/contacts/:id/edit',
    name: 'edit-contact',
    component: ContactFormView,
    props: route => ({
      mode: 'edit',
      id: route.params.id
    })
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
