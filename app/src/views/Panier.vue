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
