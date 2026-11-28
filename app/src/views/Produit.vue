<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/catalogue" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>{{ product?.nom }}</ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" :router-link="{ name: 'panier' }" class="cart-btn">
            <ion-icon :icon="cartOutline" slot="icon-only"></ion-icon>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="produit-page">
      <div v-if="!product" class="empty">Chargement...</div>
      <div v-else class="content">
        <div class="gallery">
          <div class="main-img" :style="{ backgroundImage: 'url(' + product.image + ')' }">
            <span v-if="product.nouveau" class="pill new">Nouveau</span>
            <span v-if="product.note" class="rating-badge">{{ product.note }} <ion-icon :icon="star" slot="end" size="small"></ion-icon> <span class="reviews">({{ product.avis }})</span></span>
          </div>
          <div class="thumbs">
            <div v-for="(img, i) in (product.images || [product.image])" :key="i" @click="mainImg = img" :class="['thumb', { active: mainImg === img }]" class="thumb" :style="{ backgroundImage: 'url(' + img + ')' }"></div>
          </div>
        </div>
        <div class="details">
          <span class="category">{{ product.categorie }}</span>
          <h1 class="product-name">{{ product.nom }}</h1>
          <p class="description">{{ product.description }}</p>
          <div class="price-row">
            <span class="price">{{ product.prix }} €</span>
            <span v-if="product.ancienPrix" class="price-old">{{ product.ancienPrix }} €</span>
          </div>
          <div class="stock" :class="{ out: !product.enStock }">
            {{ product.enStock ? 'En stock' : 'Rupture de stock' }}
          </div>
          <div class="qty">
            <ion-button fill="outline" size="small" @click="decrease" :disabled="(cartItem?.quantite ?? 1) <= 1">−</ion-button>
            <span class="qty-val">{{ cartItem?.quantite || 1 }}</span>
            <ion-button fill="outline" size="small" @click="increase">+</ion-button>
          </div>
          <ion-button expand="block" :disabled="!product.enStock || loading" @click="addToCart">
            {{ loading ? 'Ajout...' : 'Ajouter au panier' }}
          </ion-button>
          <ion-button expand="block" fill="outline" class="fav-btn">
            <ion-icon :icon="heart" slot="start"></ion-icon> Favoris
          </ion-button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useProduits } from '@/composables/useProduits';
import { usePanier } from '@/composables/usePanier';
import { IonIcon, IonButton } from '@ionic/vue';
import { cartOutline, star, heart } from 'ionicons/icons';

const route = useRoute();
const { obtenirProduit } = useProduits();
const { items, add: addToCartFn, setQuantity, count: cartCount } = usePanier();

const product = computed(() => obtenirProduit(route.params.id as string));
const mainImg = ref(product.value?.image);
const loading = ref(false);
const cartItem = computed(() => items.value.find(i => i.id === product.value?.id));

const increase = () => {
  if (cartItem.value) setQuantity(cartItem.value.id, (cartItem.value.quantite || 1) + 1);
};
const decrease = () => {
  if (cartItem.value) setQuantity(cartItem.value.id, (cartItem.value.quantite || 1) - 1);
};
const addToCart = async () => {
  loading.value = true;
  if (product.value) addToCartFn(product.value);
  await new Promise(r => setTimeout(r, 400));
  loading.value = false;
};
</script>

<style scoped>
.produit-page {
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
.gallery {
  display: flex;
  gap: 10px;
  padding: 0 16px;
  margin-bottom: 16px;
}
.main-img {
  flex: 1;
  height: 320px;
  border-radius: 20px;
  background-size: cover;
  background-position: center;
  background: var(--muted);
  position: relative;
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
.rating-badge {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: rgba(255,255,255,0.9);
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
}
.reviews {
  font-weight: 400;
  color: var(--text-light);
  font-size: 0.75rem;
}
.thumbs {
  display: flex;
  gap: 8px;
  flex-direction: column;
}
.thumb {
  width: 72px;
  height: 72px;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  background: var(--muted);
  border: 2px solid transparent;
  cursor: pointer;
}
.thumb.active {
  border-color: var(--primary);
}
.details {
  padding: 0 16px 80px 16px;
}
.category {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-light);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  display: block;
  margin-bottom: 6px;
}
.product-name {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text);
  margin: 0 0 10px 0;
  letter-spacing: -0.5px;
}
.description {
  color: var(--text-light);
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0 0 16px 0;
}
.price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 10px;
}
.price {
  font-weight: 800;
  color: var(--primary-dark);
  font-size: 1.3rem;
}
.price-old {
  font-size: 0.95rem;
  color: var(--text-light);
}
.stock {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--success);
  margin-bottom: 16px;
}
.stock.out {
  color: var(--error);
}
.qty {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}
.qty-val {
  font-weight: 700;
  color: var(--text);
  min-width: 24px;
  text-align: center;
}
.fav-btn {
  color: var(--text-light);
  margin-top: 8px;
}
.empty {
  text-align: center;
  padding: 40px 16px;
  color: var(--text-light);
}
</style>