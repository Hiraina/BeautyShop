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
      <form @submit.prevent="placeOrder" class="order-form" v-if="!success && panierEstVide === false">
        <div class="section">
          <span class="section-title">Récapitulatif</span>
          <div class="order-items">
            <div v-for="item in items" :key="item.id" class="order-item">
              <img :src="item.image" :alt="item.nom" class="oi-img" />
              <div class="oi-info">
                <span class="oi-name">{{ item.nom }}</span>
                <span class="oi-qty">× {{ item.quantite }}</span>
              </div>
              <span class="oi-price">{{ (item.prix * item.quantite).toFixed(2) }} €</span>
            </div>
          </div>
          <div class="order-total">
            <span>Total</span>
            <span class="order-total-value">{{ total.toFixed(2) }} €</span>
          </div>
        </div>
        <div class="section">
          <span class="section-title">Livraison</span>
          <ion-item lines="none" :class="{ 'champ-erreur': erreurs.adresse }">
            <ion-input
              slot="start"
              v-model="adresse"
              placeholder="Adresse de livraison"
              type="text"
              :class="{ erreur: erreurs.adresse }"
            ></ion-input>
          </ion-item>
          <p v-if="erreurs.adresse" class="erreur-champ">{{ erreurs.adresse }}</p>
        </div>
        <div class="section">
          <span class="section-title">Paiement</span>
          <ion-item lines="none">
            <ion-input slot="start" v-model="card" placeholder="Numéro de carte" type="text"></ion-input>
          </ion-item>
          <div class="row2">
            <ion-item lines="none">
              <ion-input slot="start" v-model="exp" placeholder="MM/AA" type="text"></ion-input>
            </ion-item>
            <ion-item lines="none">
              <ion-input slot="start" v-model="cvc" placeholder="CVC" type="text" inputmode="numeric"></ion-input>
            </ion-item>
          </div>
        </div>
        <ion-button expand="block" type="submit" :disabled="loading || !adresse.trim()" class="pay-btn">Payer {{ total.toFixed(2) }} €</ion-button>
      </form>
      <div v-if="panierEstVide" class="empty">
        <div class="empty-icon">🛒</div>
        <h3>Votre panier est vide</h3>
        <p>Ajoutez des produits avant de valider une commande.</p>
        <ion-button fill="clear" :router-link="{ name: 'catalogue' }" class="shop-btn">Aller au catalogue</ion-button>
      </div>
      <div v-if="success" class="success">
        <div class="success-icon">✓</div>
        <h3>Commande confirmée</h3>
        <p>Merci pour votre achat chez BeautyShop.</p>
        <ion-button fill="clear" :router-link="{ name: 'mes-commandes' }" class="shop-btn">Voir mes commandes</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePanier } from '@/composables/usePanier';
import { useCommandes } from '@/composables/useCommandes';
import { useAuth } from '@/composables/useAuth';
import type { Commande, ArticlePanier } from '@/types';
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonItem, IonInput, IonButton,
} from '@ionic/vue';

const { items, total, clear } = usePanier();
const { ajouterCommande } = useCommandes();
const { donneesUtilisateur } = useAuth();

const panierEstVide = computed(() => items.value.length === 0);

const loading = ref(false);
const success = ref(false);
const adresse = ref('');
const card = ref('');
const exp = ref('');
const cvc = ref('');

const erreurs = ref({ adresse: '' });

const placeOrder = async () => {
  erreurs.value = { adresse: '' };
  if (!adresse.value.trim()) {
    erreurs.value.adresse = 'L’adresse de livraison est obligatoire.';
    return;
  }

  loading.value = true;
  try {
    await new Promise(r => setTimeout(r, 1000));

    const commande: Commande = {
      id: crypto.randomUUID(),
      utilisateurId: donneesUtilisateur.value?.uid ?? 'inconnu',
      articles: items.value.map((a: ArticlePanier) => ({ ...a })),
      total: total.value,
      statut: 'en_attente',
      dateCreation: new Date().toISOString(),
      adresse: adresse.value.trim(),
    };

    ajouterCommande(commande);
    await clear();
    success.value = true;
  } catch {
    // ignore
  } finally {
    loading.value = false;
  }
};
</script>
