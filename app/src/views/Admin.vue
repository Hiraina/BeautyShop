<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-title>Administration</ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" color="primary" :router-link="{ name: 'accueil' }">Retour boutique</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="admin-page">
      <div class="admin-header">
        <h2>Gestion</h2>
        <p>Produits et commandes</p>
      </div>
      <ion-grid class="admin-grid">
        <ion-row>
          <ion-col size="6">
            <ion-card class="admin-card" @click="goProduits">
              <ion-card-content>
                <div class="card-icon">📦</div>
                <h3>Produits</h3>
                <p>{{ productsCount }} produits en ligne</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
          <ion-col size="6">
            <ion-card class="admin-card" @click="goCommandes">
              <ion-card-content>
                <div class="card-icon">🧾</div>
                <h3>Commandes</h3>
                <p>{{ commandesCount }} commandes</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
      <div class="section">
        <span class="section-title">Derniers ajouts</span>
        <ion-list lines="none">
          <ion-item v-for="p in recent" :key="p.id" lines="none" class="admin-item">
            <img :src="p.image" :alt="p.nom" class="admin-img" />
            <ion-label>
              <h2>{{ p.nom }}</h2>
              <p>{{ p.prix }} € · {{ p.categorie }}</p>
            </ion-label>
            <ion-badge slot="end" :color="p.enStock ? 'success' : 'danger'">{{ p.enStock ? 'En stock' : 'Rupture' }}</ion-badge>
          </ion-item>
        </ion-list>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useProduits } from '@/composables/useProduits';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonContent, IonButton,
  IonCard, IonCardContent, IonGrid, IonRow, IonCol, IonList, IonItem, IonLabel, IonBadge,
} from '@ionic/vue';

const { produits } = useProduits();
const productsCount = produits.value.length;
const commandesCount = 12;
const recent = computed(() => produits.value.slice(0, 5));

const goProduits = () => {}
const goCommandes = () => {}
</script>

<style scoped>
.admin-page .admin-header { padding: 20px 16px; background: var(--surface); border-bottom: 1px solid var(--border); }
.admin-page .admin-header h2, .admin-page .admin-header p { margin: 0 0 4px; }
.admin-page .admin-header p, .admin-page .admin-card p { color: var(--text-light); }
.admin-page .admin-grid { padding: 12px; }
.admin-page .admin-card { height: 130px; }
.admin-page .card-icon { font-size: 1.8rem; }
.admin-page .section { margin: 12px 16px; }
.admin-page .admin-img { width: 52px; height: 52px; border-radius: 10px; object-fit: cover; }
</style>
