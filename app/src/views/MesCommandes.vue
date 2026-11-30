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
      <div v-if="commandesUtilisateur.length === 0" class="empty">
        <div class="empty-icon">📦</div>
        <h3>Aucune commande pour le moment</h3>
        <p>Votre historique d'achats apparaîtra ici.</p>
        <ion-button fill="clear" :router-link="{ name: 'catalogue' }" class="shop-btn">Aller au catalogue</ion-button>
      </div>
      <ion-list v-else class="orders-list">
        <ion-item v-for="o in commandesUtilisateur" :key="o.id" lines="full" @click="voirDetails(o)" class="order-item">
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
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonList, IonItem, IonAvatar, IonLabel, IonBadge, IonButton,
} from '@ionic/vue';

const router = useRouter();
const { commandes: commandesUtilisateur, chargerCommandes } = useCommandes();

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
.mescommandes-page .orders-list { background: transparent; }
.mescommandes-page .order-item { margin: 8px 12px; --border-radius: 12px; }
.mescommandes-page .order-price { color: var(--primary-dark); font-weight: 700; }
</style>
