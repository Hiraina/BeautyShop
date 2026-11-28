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
import { IonIcon, IonSearchbar, IonButton, IonItem } from '@ionic/vue';
import { cartOutline, add } from 'ionicons/icons';

const { produitsFiltres, categories, recherche, categorieSelectionnee, tri } = useProduits();
const { add: addToCartFn, count: cartCount } = usePanier();

const selectedCat = ref<string | undefined>(undefined);

const onSearch = (e: CustomEvent<{ value?: string | null }>) => {
  recherche.value = e.detail.value ?? '';
};

const addToCart = (p: any) => {
  addToCartFn(p);
};

const openSort = () => {
  const current = tri.value;
  if (current === 'prix-croissant') tri.value = 'prix-decroissant';
  else if (current === 'prix-decroissant') tri.value = 'aucun';
  else tri.value = 'prix-croissant';
};
</script>

<style scoped>
.catalog-page {
  background: var(--background);
}
.cart-btn {
  position: relative;
  color: var(--text);
}
.cart-badge {
  position: absolute;
  top: 6px;
  right: 2px;
  background: var(--primary);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
ion-searchbar {
  margin: 16px;
  --background: var(--muted);
  --border-radius: 14px;
}
.toolbar {
  display: flex;
  gap: 8px;
  padding: 0 16px 10px 16px;
  flex-wrap: wrap;
}
.filters {
  display: flex;
  gap: 8px;
  padding: 0 16px 14px 16px;
  overflow-x: auto;
  scrollbar-width: none;
}
.filters::-webkit-scrollbar {
  display: none;
}
.filter-pill {
  flex-shrink: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.filter-pill.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}
.empty {
  text-align: center;
  padding: 40px 16px;
  color: var(--text-light);
}
.product-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 16px 80px 16px;
}
.product-item {
  --background: var(--surface);
  --border-radius: 16px;
  border: 1px solid var(--border);
}
.item-img {
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: 12px;
  background: var(--muted);
}
.item-info {
  flex: 1;
  padding: 0 14px;
}
.item-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text);
  margin: 0 0 4px 0;
}
.item-cat {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-light);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  display: block;
  margin-bottom: 4px;
}
.item-price {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: 4px;
}
.item-price-current {
  font-weight: 800;
  color: var(--primary-dark);
}
.item-price-old {
  font-size: 0.8rem;
  color: var(--text-light);
}
.add-btn {
  color: var(--primary);
  --border-radius: 50%;
  width: 36px;
  height: 36px;
}
.list-link {
  text-decoration: none;
  display: contents;
}
</style>