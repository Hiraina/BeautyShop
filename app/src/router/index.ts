import { createRouter, createWebHistory } from '@ionic/vue-router';
import { useAuth } from '@/composables/useAuth';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/connexion' },
  { path: '/splash', name: 'splash', component: () => import('@/views/Splash.vue') },
  { path: '/inscription', name: 'inscription', component: () => import('@/views/Inscription.vue') },
  { path: '/connexion', name: 'connexion', component: () => import('@/views/Connexion.vue') },
  { path: '/accueil', name: 'accueil', component: () => import('@/views/Accueil.vue') },
  { path: '/catalogue', name: 'catalogue', component: () => import('@/views/Catalogue.vue') },
  { path: '/produit/:id', name: 'produit', component: () => import('@/views/Produit.vue') },
  { path: '/panier', name: 'panier', component: () => import('@/views/Panier.vue') },
  { path: '/commande', name: 'commande', component: () => import('@/views/Commande.vue') },
  { path: '/mes-commandes', name: 'mes-commandes', component: () => import('@/views/MesCommandes.vue') },
  { path: '/mes-commandes/:id', name: 'mes-commandes-detail', component: () => import('@/views/CommandeDetail.vue') },
  { path: '/profil', name: 'profil', component: () => import('@/views/Profil.vue') },
  { path: '/notifications', name: 'notifications', component: () => import('@/views/Notifications.vue') },
  { path: '/admin', name: 'admin', component: () => import('@/views/Admin.vue') },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (vers, de, suivant) => {
  const pagesPubliques = ['/splash', '/inscription', '/connexion'];
  const { initialiserAuth, estAuthentifie } = useAuth();
  await initialiserAuth();

  const authRequise = !pagesPubliques.includes(vers.path);
  if (authRequise && !estAuthentifie.value) {
    suivant('/connexion');
  } else {
    suivant();
  }
});

export default router;