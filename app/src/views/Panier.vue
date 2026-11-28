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
import { IonItem, IonButton } from '@ionic/vue';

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
.cart-page {
  background: var(--background);
}
.empty {
  text-align: center;
  padding: 60px 20px;
}
.empty-icon {
  font-size: 3rem;
  margin-bottom: 16px;
  display: block;
}
.empty h3 {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
  margin: 0 0 6px 0;
}
.empty p {
  color: var(--text-light);
  font-size: 0.9rem;
  margin: 0 0 20px 0;
}
.shop-btn {
  color: var(--primary);
  font-weight: 600;
}
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 16px;
}
.cart-item {
  --background: var(--surface);
  --border-radius: 16px;
  border: 1px solid var(--border);
  --inner-padding-top: 14px;
  --inner-padding-bottom: 14px;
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
  gap: 8px;
  margin-top: 4px;
}
.item-price-current {
  font-weight: 800;
  color: var(--primary-dark);
}
.item-qty {
  font-size: 0.85rem;
  color: var(--text-light);
}
.item-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}
.item-qty-display {
  min-width: 24px;
  text-align: center;
  font-weight: 700;
  color: var(--text);
}
.remove-btn {
  color: var(--error);
  font-weight: 600;
  font-size: 0.8rem;
}
.summary {
  position: sticky;
  bottom: 0;
  background: var(--surface);
  border-top: 1px solid var(--border);
  padding: 16px;
  box-shadow: 0 -2px 10px rgba(74,64,56,0.04);
}
.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: var(--text);
  margin-bottom: 6px;
}
.summary-row-livraison {
  color: var(--text-light);
  font-size: 0.85rem;
}
.summary-livraison {
  color: var(--success);
  font-weight: 700;
}
.summary-divider {
  height: 1px;
  background: var(--border);
  margin: 10px 0;
}
.summary-row-total {
  font-size: 1rem;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 14px;
}
.summary-total {
  font-weight: 800;
  color: var(--primary-dark);
}
.checkout-btn {
  --background: var(--primary);
  --color: #fff;
  font-weight: 700;
  font-size: 1rem;
}
</style>