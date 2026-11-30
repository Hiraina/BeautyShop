<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-title>
          <img src="/coton.png" class="logo-marque logo-accueil" alt="Logo BeautyShop" />
          BeautyShop
        </ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" :router-link="{ name: 'panier' }" class="cart-btn">
            <ion-icon :icon="cartOutline" slot="icon-only"></ion-icon>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </ion-button>
        <ion-button fill="clear" :router-link="{ name: 'profil' }" class="profile-btn">
          <img :src="avatarUrl" class="avatar-petit" alt="Photo de profil" slot="icon-only" />
        </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="home-page">
      <div class="banner">
        <div class="badge">Nouvelle collection</div>
        <h2>Éclat nude naturel</h2>
        <p>Des soins doux pour une beauté minimaliste.</p>
        <ion-button fill="clear" class="shop-btn" :router-link="{ name: 'catalogue' }">Découvrir <ion-icon :icon="chevronForward" slot="end"></ion-icon></ion-button>
      </div>
      <ion-searchbar @ion-input="onSearch" placeholder="Rechercher un produit..." :debounce="300"></ion-searchbar>
      <div class="section">
        <div class="section-header">
          <span class="section-title">Sélection nude</span>
          <a href="#" class="see-all">Voir tout</a>
        </div>
        <div class="featured-scroll">
          <router-link v-for="p in featured" :key="p.id" :to="{ name: 'produit', params: { id: p.id } }" class="featured-link">
            <ion-card class="product-card">
              <img :src="p.image" :alt="p.nom" class="product-img" />
              <div v-if="p.nouveau" class="pill new">Nouveau</div>
              <ion-card-content class="product-info">
                <span class="category">{{ p.categorie }}</span>
                <h3 class="product-name">{{ p.nom }}</h3>
                <div class="price-row">
                  <span class="price">{{ p.prix }} €</span>
                  <span v-if="p.ancienPrix" class="price-old">{{ p.ancienPrix }} €</span>
                </div>
              </ion-card-content>
            </ion-card>
          </router-link>
        </div>
      </div>
      <div class="section">
        <div class="section-header">
          <span class="section-title">Par catégorie</span>
        </div>
        <div class="category-grid">
          <button v-for="c in categories" :key="c.cle" @click="selectCategory(c.cle)" :class="['cat-btn', { active: selectedCat === c.cle }]" class="cat-btn">
            {{ c.label }}
          </button>
        </div>
      </div>
      <div class="section">
        <div class="section-header">
          <span class="section-title">Tous les produits</span>
          <a href="#" class="see-all" @click.prevent="$router.push({ name: 'catalogue' })">Voir le catalogue</a>
        </div>
        <div class="product-grid">
          <router-link v-for="p in produits" :key="p.id" :to="{ name: 'produit', params: { id: p.id } }" class="grid-link">
            <ion-card class="product-card">
              <img :src="p.image" :alt="p.nom" class="product-img" />
              <div v-if="p.nouveau" class="pill new">Nouveau</div>
              <ion-card-content class="product-info">
                <span class="category">{{ p.categorie }}</span>
                <h3 class="product-name">{{ p.nom }}</h3>
                <div class="price-row">
                  <span class="price">{{ p.prix }} €</span>
                  <span v-if="p.ancienPrix" class="price-old">{{ p.ancienPrix }} €</span>
                </div>
              </ion-card-content>
            </ion-card>
          </router-link>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/composables/useAuth';
import { useProduits } from '@/composables/useProduits';
import { usePanier } from '@/composables/usePanier';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonContent,
  IonIcon, IonSearchbar, IonCard, IonCardContent, IonButton,
} from '@ionic/vue';
import { cartOutline, chevronForward } from 'ionicons/icons';

const DEFAULT_AVATAR = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="%23e5e0da"/><circle cx="100" cy="70" r="30" fill="%23f7f5f2"/><ellipse cx="100" cy="140" rx="50" ry="40" fill="%23e5e0da"/></svg>';

const router = useRouter();
const { donneesUtilisateur } = useAuth();
const { produits, categories, recherche, categorieSelectionnee } = useProduits();
const { count: cartCount } = usePanier();

const avatarUrl = computed(() => donneesUtilisateur.value?.avatar || DEFAULT_AVATAR);

const featured = computed(() => produits.value.filter(p => p.nude).slice(0, 4));
const selectedCat = ref<string | undefined>(undefined);

const onSearch = (e: CustomEvent<{ value?: string | null }>) => {
  recherche.value = e.detail.value ?? '';
};

const selectCategory = (key: string) => {
  selectedCat.value = key;
  categorieSelectionnee.value = key;
  router.push({ name: 'catalogue' });
};
</script>
