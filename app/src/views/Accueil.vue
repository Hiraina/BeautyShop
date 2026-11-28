<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-title>BeautyShop</ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" :router-link="{ name: 'panier' }" class="cart-btn">
            <ion-icon :icon="cartOutline" slot="icon-only"></ion-icon>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </ion-button>
          <ion-button fill="clear" :router-link="{ name: 'profil' }" class="profile-btn">
            <ion-icon :icon="personOutline" slot="icon-only"></ion-icon>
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
import { useProduits } from '@/composables/useProduits';
import { usePanier } from '@/composables/usePanier';
import { IonIcon, IonSearchbar, IonCard, IonCardContent, IonButton } from '@ionic/vue';
import { cartOutline, personOutline, chevronForward } from 'ionicons/icons';

const router = useRouter();
const { produits, categories, recherche, categorieSelectionnee, produitsFiltres } = useProduits();
const { count: cartCount } = usePanier();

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

<style scoped>
.home-page {
  background: var(--background);
}
ion-toolbar {
  --border-color: var(--border);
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
.profile-btn {
  color: var(--text);
}
.banner {
  background: linear-gradient(135deg, #F9F5F1 0%, #EDE1D4 100%);
  border-radius: 24px;
  padding: 26px 20px;
  margin: 16px 16px 0 16px;
  text-align: center;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
}
.banner .badge {
  display: inline-block;
  background: var(--primary);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 10px;
  letter-spacing: 0.5px;
}
.banner h2 {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text);
  margin: 0 0 6px 0;
  letter-spacing: -0.5px;
}
.banner p {
  color: var(--text-light);
  font-size: 0.95rem;
  margin: 0 0 16px 0;
}
.banner .shop-btn {
  color: var(--primary);
  font-weight: 600;
}
.section {
  padding: 0 16px;
  margin-top: 20px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}
.section-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
}
.see-all {
  color: var(--primary);
  font-weight: 600;
  font-size: 0.85rem;
  text-decoration: none;
}
.product-card {
  --background: var(--surface);
  --border-radius: 18px;
  border: 1px solid var(--border);
}
.product-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 14px 14px 0 0;
  background: var(--muted);
}
.pill.new {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--primary);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.product-info {
  padding: 12px 14px 10px 14px !important;
}
.category {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-light);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  display: block;
  margin-bottom: 4px;
}
.product-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text);
  margin: 0 0 6px 0;
}
.price-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.price {
  font-weight: 800;
  color: var(--primary-dark);
}
.price-old {
  font-size: 0.8rem;
  color: var(--text-light);
}
ion-searchbar {
  --background: var(--muted);
  --border-radius: 14px;
  margin: 16px;
}
.category-grid {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}
.category-grid::-webkit-scrollbar {
  display: none;
}
.cat-btn {
  flex-shrink: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 10px 16px;
  border-radius: 24px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.cat-btn.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.grid-link {
  text-decoration: none;
  display: contents;
}
.featured-scroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none;
}
.featured-scroll::-webkit-scrollbar {
  display: none;
}
.featured-link {
  text-decoration: none;
  display: block;
  flex-shrink: 0;
  width: 210px;
}
</style>