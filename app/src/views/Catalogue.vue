<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/accueil" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Catalogue</ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" :router-link="{ name: 'panier' }" class="cart-btn">
            <ion-icon :icon="cartOutline" slot="icon-only"></ion-icon>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="catalog-page">
      <ion-searchbar @ion-input="onSearch" placeholder="Rechercher un produit..." :debounce="300"></ion-searchbar>
      <div class="toolbar">
        <ion-button fill="outline" size="small" :color="selectedCat ? 'primary' : undefined" @click="selectedCat = undefined">Toutes catégories</ion-button>
        <ion-button fill="outline" size="small" @click="openSort">Trier par prix</ion-button>
      </div>
      <div class="filters">
        <button v-for="c in categories" :key="c.cle" @click="selectedCat = c.cle" :class="['filter-pill', { active: selectedCat === c.cle }]" class="filter-pill">
          {{ c.label }}
        </button>
      </div>
      <div v-if="produitsFiltres.length === 0" class="empty">
        <p>Aucun produit trouvé.</p>
      </div>
      <div class="product-list">
        <router-link v-for="p in produitsFiltres" :key="p.id" :to="{ name: 'produit', params: { id: p.id } }" class="list-link">
          <ion-item lines="none" class="product-item">
            <img :src="p.image" :alt="p.nom" class="item-img" />
            <div class="item-info">
              <h3 class="item-name">{{ p.nom }}</h3>
              <span class="item-cat">{{ p.categorie }}</span>
              <div class="item-price">
                <span class="item-price-current">{{ p.prix }} €</span>
                <span v-if="p.ancienPrix" class="item-price-old">{{ p.ancienPrix }} €</span>
              </div>
            </div>
            <ion-button fill="clear" @click.stop="addToCart(p)" class="add-btn">
              <ion-icon :icon="add" slot="icon-only"></ion-icon>
            </ion-button>
          </ion-item>
        </router-link>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useProduits } from '@/composables/useProduits';
import { usePanier } from '@/composables/usePanier';
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonIcon, IonSearchbar, IonButton, IonItem,
} from '@ionic/vue';
import { cartOutline, add } from 'ionicons/icons';
import type { Produit } from '@/types';

const { produitsFiltres, categories, recherche, categorieSelectionnee, tri } = useProduits();
const { add: addToCartFn, count: cartCount } = usePanier();

const selectedCat = ref<string | undefined>(undefined);

const onSearch = (e: CustomEvent<{ value?: string | null }>) => {
  recherche.value = e.detail.value ?? '';
};

const addToCart = async (p: Produit) => {
  await addToCartFn(p);
};

const openSort = () => {
  const current = tri.value;
  if (current === 'prix-croissant') tri.value = 'prix-decroissant';
  else if (current === 'prix-decroissant') tri.value = 'aucun';
  else tri.value = 'prix-croissant';
};
</script>

<style scoped>
.catalog-page .toolbar { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 16px; }
.catalog-page .filters { display: flex; gap: 8px; overflow-x: auto; padding: 12px 16px; }
.catalog-page .filter-pill { flex: 0 0 auto; padding: 8px 14px; border: 1px solid var(--border); border-radius: 20px; background: var(--surface); color: var(--text); }
.catalog-page .filter-pill.active { border-color: var(--primary); background: var(--primary); color: var(--ion-color-primary-contrast); }
.catalog-page .product-list { display: grid; gap: 10px; padding: 8px 16px; }
.catalog-page .list-link { text-decoration: none; }
.catalog-page .item-img { width: 64px; height: 64px; border-radius: 10px; object-fit: cover; }
.catalog-page .item-info { flex: 1; padding: 0 10px; }
.catalog-page .item-name { margin: 0 0 4px; color: var(--text); font-size: .95rem; }
.catalog-page .item-cat { color: var(--text-light); font-size: .75rem; }
.catalog-page .add-btn { --border-radius: 50%; }
</style>
