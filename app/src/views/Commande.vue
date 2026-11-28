<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/panier" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Commande</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="commande-page">
      <form @submit.prevent="placeOrder" class="order-form" v-if="!success">
        <div class="section">
          <span class="section-title">Récapitulatif</span>
          <div class="order-items">
            <div v-for="item in items" :key="item.id" class="order-item">
              <img :src="item.image" :alt="item.nom" class="oi-img" />
              <div class="oi-info">
                <span class="oi-name">{{ item.nom }}</span>
                <span class="oi-qty">× {{ item.quantite }}</span>
              </div>
              <span class="oi-price">{{ item.prix * item.quantite }} €</span>
            </div>
          </div>
          <div class="order-total">
            <span>Total</span>
            <span class="order-total-value">{{ total }} €</span>
          </div>
        </div>
        <div class="section">
          <span class="section-title">Livraison</span>
          <ion-item lines="none">
            <ion-input slot="start" v-model="address" placeholder="Adresse de livraison" type="text"></ion-input>
          </ion-item>
          <ion-item lines="none">
            <ion-input slot="start" v-model="city" placeholder="Ville" type="text"></ion-input>
          </ion-item>
          <ion-item lines="none">
            <ion-input slot="start" v-model="zip" placeholder="Code postal" type="text"></ion-input>
          </ion-item>
        </div>
        <div class="section">
          <span class="section-title">Paiement</span>
          <ion-item lines="none">
            <ion-input slot="start" v-model="card" placeholder="Numéro de carte" type="text"></ion-input>
          </ion-item>
          <div class="row2">
            <ion-item lines="none" style="flex:1">
              <ion-input slot="start" v-model="exp" placeholder="MM/AA" type="text"></ion-input>
            </ion-item>
            <ion-item lines="none" style="flex:1">
              <ion-input slot="start" v-model="cvc" placeholder="CVC" type="text" inputmode="numeric"></ion-input>
            </ion-item>
          </div>
        </div>
        <ion-button expand="block" type="submit" :disabled="loading" class="pay-btn">Payer {{ total }} €</ion-button>
      </form>
      <div v-if="success" class="success">
        <div class="success-icon">✓</div>
        <h3>Commande confirmée</h3>
        <p>Merci pour votre achat chez BeautyShop.</p>
        <ion-button fill="clear" :router-link="{ name: 'accueil' }" class="shop-btn">Retour à l'accueil</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePanier } from '@/composables/usePanier';
import { IonItem, IonInput, IonButton } from '@ionic/vue';

const { items, total, clear } = usePanier();
const loading = ref(false);
const success = ref(false);
const address = ref('');
const city = ref('');
const zip = ref('');
const card = ref('');
const exp = ref('');
const cvc = ref('');

const placeOrder = async () => {
  loading.value = true;
  await new Promise(r => setTimeout(r, 1200));
  clear();
  success.value = true;
  loading.value = false;
};
</script>

<style scoped>
.commande-page {
  background: var(--background);
}
.order-form {
  max-width: 430px;
  margin: 0 auto;
  padding: 0 16px 80px 16px;
}
.section {
  margin-bottom: 20px;
}
.section-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
  display: block;
}
ion-item {
  --background: var(--surface);
  --border-radius: 12px;
  border: 1px solid var(--border);
  margin-bottom: 8px;
}
.order-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}
.order-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
}
.order-item:last-child {
  border-bottom: none;
}
.oi-img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 10px;
  background: var(--muted);
  flex-shrink: 0;
}
.oi-info {
  flex: 1;
}
.oi-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text);
  display: block;
  margin-bottom: 2px;
}
.oi-qty {
  font-size: 0.8rem;
  color: var(--text-light);
}
.oi-price {
  font-weight: 700;
  color: var(--primary-dark);
  min-width: 56px;
  text-align: right;
  flex-shrink: 0;
}
.order-total {
  display: flex;
  justify-content: space-between;
  font-size: 1rem;
  font-weight: 800;
  color: var(--text);
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--border);
}
.order-total-value {
  color: var(--primary-dark);
}
.row2 {
  display: flex;
  gap: 10px;
}
.pay-btn {
  --background: var(--primary);
  --color: #fff;
  font-weight: 700;
  font-size: 1rem;
  margin-top: 10px;
}
.success {
  text-align: center;
  padding: 60px 20px;
}
.success-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--success);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 800;
  margin: 0 auto 20px auto;
}
.success h3 {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
  margin: 0 0 6px 0;
}
.success p {
  color: var(--text-light);
  font-size: 0.9rem;
  margin: 0 0 20px 0;
}
.shop-btn {
  color: var(--primary);
  font-weight: 600;
}
</style>