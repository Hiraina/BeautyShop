<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/mes-commandes" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Détails commande</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="commandedetail-page">
      <div v-if="!commande" class="loading">
        <ion-spinner name="crescent"></ion-spinner>
      </div>
      <div v-else-if="commande" class="detail">
        <div class="order-header">
          <span class="order-id">Commande #{{ commande.id.slice(0, 8) }}</span>
          <ion-badge :color="couleurStatut" slot="end">{{ libelleStatut }}</ion-badge>
        </div>
        <div class="order-date">{{ formaterDate(commande.dateCreation) }}</div>
        <div v-if="commande.adresse" class="order-address">
          <ion-icon slot="start" :icon="locationOutline" color="primary"></ion-icon>
          <ion-label>{{ commande.adresse }}</ion-label>
        </div>
        <ion-list lines="full" class="items-list">
          <ion-item v-for="a in commande.articles" :key="a.id" lines="none" class="detail-item">
            <img :src="a.image" :alt="a.nom" class="detail-img" />
            <div class="detail-info">
              <h3 class="detail-name">{{ a.nom }}</h3>
              <span class="detail-qty">× {{ a.quantite }}</span>
            </div>
            <span class="detail-price">{{ (a.prix * a.quantite).toFixed(2) }} €</span>
          </ion-item>
        </ion-list>
        <div class="order-total">
          <span>Total</span>
          <span class="order-total-value">{{ commande.total.toFixed(2) }} €</span>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useCommandes } from '@/composables/useCommandes';
import { onMounted } from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonSpinner, IonBadge, IonIcon, IonLabel, IonList, IonItem,
} from '@ionic/vue';
import { locationOutline } from 'ionicons/icons';

const route = useRoute();
const { commandes, chargerCommandes, obtenirCommande } = useCommandes();

const commande = computed(() => obtenirCommande(route.params.id as string));

const couleurStatut = computed(() => {
  if (!commande.value) return 'warning';
  const s = commande.value.statut;
  if (s === 'livree') return 'success';
  if (s === 'expediee') return 'primary';
  if (s === 'confirmee') return 'primary';
  return 'warning';
});

const libelleStatut = computed(() => {
  if (!commande.value) return '';
  switch (commande.value.statut) {
    case 'en_attente': return 'En attente';
    case 'confirmee': return 'Confirmée';
    case 'expediee': return 'Expédiée';
    case 'livree': return 'Livrée';
    case 'annulee': return 'Annulée';
    default: return commande.value.statut;
  }
});

function formaterDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
}

onMounted(async () => {
  await chargerCommandes();
});
</script>

<style scoped>
.commandedetail-page .loading { display: grid; min-height: 50vh; place-items: center; }
.commandedetail-page .detail { padding: 16px; }
.commandedetail-page .order-header { display: flex; align-items: center; justify-content: space-between; }
.commandedetail-page .order-id { font-weight: 700; }
.commandedetail-page .order-date { margin: 8px 0 16px; color: var(--text-light); }
.commandedetail-page .order-address { margin-bottom: 12px; padding: 12px; border-radius: 12px; background: var(--surface); }
.commandedetail-page .detail-item { --border-radius: 12px; }
.commandedetail-page .detail-img { width: 48px; height: 48px; border-radius: 8px; object-fit: cover; }
.commandedetail-page .detail-info { flex: 1; padding: 0 10px; }
.commandedetail-page .detail-name { margin: 0; font-size: .95rem; }
.commandedetail-page .detail-qty { color: var(--text-light); font-size: .82rem; }
.commandedetail-page .order-total { display: flex; justify-content: space-between; margin-top: 12px; padding: 12px; border-radius: 12px; background: var(--surface); font-weight: 700; }
</style>
