<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-title>Panier</ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" color="primary" :disabled="articles.length === 0" @click="checkout">Commander</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="cart-page">
      <div v-if="articles.length === 0" class="empty">
        <div class="empty-icon">🛒</div>
        <h3>Votre panier est vide</h3>
        <p>Découvrez nos produits cosmétiques nude.</p>
        <ion-button fill="clear" :router-link="{ name: 'catalogue' }" class="shop-btn">Aller au catalogue</ion-button>
      </div>
      <div v-else class="cart-list">
        <ion-item v-for="item in articles" :key="item.id" lines="none" class="cart-item">
          <img :src="item.image" :alt="item.nom" class="item-img" />
          <div class="item-info">
            <h3 class="item-name">{{ item.nom }}</h3>
            <span class="item-cat">{{ item.categorie }}</span>
            <div class="item-price">
              <span class="item-price-current">{{ item.prix }} €</span>
              <span class="item-qty">× {{ item.quantite }}</span>
            </div>
          </div>
          <div class="item-controls">
            <ion-button fill="clear" size="small" @click="changeQty(item.id, item.quantite - 1)">−</ion-button>
            <span class="item-qty-display">{{ item.quantite }}</span>
            <ion-button fill="clear" size="small" @click="changeQty(item.id, item.quantite + 1)">+</ion-button>
            <ion-button fill="clear" color="danger" @click="remove(item.id)" class="remove-btn">Supprimer</ion-button>
          </div>
        </ion-item>
      </div>
      <div class="summary">
        <div class="summary-row">
          <span>Sous-total</span>
          <span class="summary-total">{{ total }} €</span>
        </div>
        <div class="summary-row summary-row-livraison">
          <span>Livraison</span>
          <span class="summary-livraison">Offerte</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-row summary-row-total">
          <span>Total</span>
          <span class="summary-total">{{ total }} €</span>
        </div>
        <ion-button expand="block" :disabled="articles.length === 0" @click="checkout" class="checkout-btn">Valider la commande</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePanier } from '@/composables/usePanier';
import { useRouter } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonContent,
  IonItem, IonButton,
} from '@ionic/vue';

const { items: articles, total, setQuantity: changeQtyFn, remove, count: cartCount } = usePanier();
const router = useRouter();

const changeQty = (id: string, qty: number) => {
  changeQtyFn(id, qty);
};

const checkout = () => {
  router.push('/commande');
};
</script>

<style scoped>
.cart-page .cart-list { display: grid; gap: 10px; padding: 12px 16px 0; }
.cart-page .cart-item { --inner-padding-top: 10px; --inner-padding-bottom: 10px; }
.cart-page .item-img { width: 64px; height: 64px; border-radius: 10px; object-fit: cover; }
.cart-page .item-info { flex: 1; padding: 0 10px; }
.cart-page .item-name { margin: 0 0 4px; font-size: .95rem; }
.cart-page .item-cat, .cart-page .item-qty { color: var(--text-light); font-size: .8rem; }
.cart-page .item-controls { display: flex; align-items: center; gap: 8px; }
.cart-page .item-qty-display { min-width: 20px; text-align: center; }
.cart-page .remove-btn { --color: var(--error); }
.cart-page .summary { position: sticky; bottom: 0; padding: 14px 16px; border-top: 1px solid var(--border); background: var(--surface); }
.cart-page .summary-row { display: flex; justify-content: space-between; margin-bottom: 6px; }
.cart-page .summary-row-total { margin: 10px 0; font-weight: 700; }
.cart-page .summary-livraison { color: var(--success); }
</style>
