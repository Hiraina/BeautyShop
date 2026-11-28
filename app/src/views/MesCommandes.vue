<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/accueil" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Mes commandes</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="mescommandes-page">
      <div v-if="commandes.length === 0" class="empty">
        <div class="empty-icon">📦</div>
        <h3>Aucune commande pour le moment</h3>
        <p>Votre historique d'achats apparaîtra ici.</p>
        <ion-button fill="clear" :router-link="{ name: 'catalogue' }" class="shop-btn">Aller au catalogue</ion-button>
      </div>
      <ion-list v-else class="orders-list">
        <ion-item v-for="o in commandes" :key="o.id" lines="full" @click="voirDetails(o)" class="order-item">
          <ion-avatar slot="start">
            <img :src="o.articles[0]?.image" :alt="o.articles[0]?.nom" />
          </ion-avatar>
          <ion-label>
            <h2>{{ o.articles[0]?.nom || 'Commande' }}</h2>
            <p>{{ formaterDate(o.dateCreation) }} · {{ libelleStatut(o.statut) }}</p>
          </ion-label>
          <ion-badge slot="end" :color="couleurStatut(o.statut)">{{ libelleStatut(o.statut) }}</ion-badge>
          <div slot="end" class="order-price">{{ o.total.toFixed(2) }} €</div>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { useCommandes } from '@/composables/useCommandes';
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';
import { IonAvatar, IonLabel, IonBadge } from '@ionic/vue';

const router = useRouter();
const { commandes, chargerCommandes } = useCommandes();

onMounted(async () => {
  await chargerCommandes();
});

function voirDetails(commande: any) {
  router.push(`/mes-commandes/${commande.id}`);
}

function couleurStatut(statut: string): string {
  if (statut === 'livree') return 'success';
  if (statut === 'expediee') return 'primary';
  if (statut === 'confirmee') return 'primary';
  return 'warning';
}

function libelleStatut(statut: string): string {
  switch (statut) {
    case 'en_attente': return 'En attente';
    case 'confirmee': return 'Confirmée';
    case 'expediee': return 'Expédiée';
    case 'livree': return 'Livrée';
    case 'annulee': return 'Annulée';
    default: return statut;
  }
}

function formaterDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
}
</script>

<style scoped>
.mescommandes-page {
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
.orders-list {
  --background: var(--background);
}
.order-item {
  --background: var(--surface);
  --border-radius: 16px;
  --border-color: var(--border);
  margin: 0 16px 12px 16px !important;
}
.order-price {
  font-weight: 800;
  color: var(--primary-dark);
}
</style>