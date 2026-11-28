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
import { IonCard, IonCardContent, IonGrid, IonRow, IonCol, IonList, IonItem, IonLabel, IonBadge } from '@ionic/vue';

const { produits } = useProduits();
const productsCount = produits.value.length;
const commandesCount = 12;
const recent = computed(() => produits.value.slice(0, 5));

const goProduits = () => {}
const goCommandes = () => {}
</script>

<style scoped>
.admin-page {
  background: var(--background);
}
.admin-header {
  padding: 20px 16px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.admin-header h2 {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
  margin: 0 0 4px 0;
}
.admin-header p {
  color: var(--text-light);
  font-size: 0.9rem;
  margin: 0;
}
.admin-grid {
  --background: var(--background);
  padding: 16px;
}
.admin-card {
  --background: var(--surface);
  --border-radius: 18px;
  border: 1px solid var(--border);
  height: 130px;
  cursor: pointer;
}
.card-icon {
  font-size: 2rem;
  margin-bottom: 10px;
  display: block;
}
.admin-card h3 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text);
  margin: 0 0 4px 0;
}
.admin-card p {
  font-size: 0.85rem;
  color: var(--text-light);
  margin: 0;
}
.section {
  padding: 0 16px;
  margin-top: 16px;
}
.section-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
  display: block;
}
.admin-item {
  --background: var(--surface);
  --border-radius: 14px;
  border: 1px solid var(--border);
  margin: 0 16px 8px 16px !important;
}
.admin-img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 10px;
  background: var(--muted);
  flex-shrink: 0;
}
</style>