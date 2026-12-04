<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/profil" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Notifications</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="notifications-page">
      <ion-list lines="full" class="settings-list">
        <ion-item lines="none" class="setting-item">
          <ion-icon slot="start" :icon="notificationsOutline" color="primary"></ion-icon>
          <ion-label>Activer les notifications</ion-label>
          <ion-toggle
            slot="end"
            :checked="notificationsActives"
            @ion-change="surChangementToggle"
          ></ion-toggle>
        </ion-item>
      </ion-list>

      <div class="info-block">
        <p class="info-text">
          Recevez des rappels et confirmations (préparation de commande, promotions) directement sur votre téléphone.
        </p>
        <ion-button
          expand="block"
          fill="outline"
          :disabled="!notificationsActives"
          @click="envoyerTest"
          class="test-btn"
        >
          <ion-icon slot="start" :icon="sendOutline"></ion-icon>
          Envoyer une notification de test
        </ion-button>
        <p v-if="message" class="message">{{ message }}</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonIcon, IonToggle, IonButton,
} from '@ionic/vue';
import { notificationsOutline, sendOutline } from 'ionicons/icons';
import { useNotifications } from '@/composables/useNotifications';

const {
  notificationsActives,
  chargerEtat,
  activerNotifications,
  planifierNotification,
} = useNotifications();

const message = ref('');

onMounted(() => {
  chargerEtat();
});

const surChangementToggle = async (e: CustomEvent) => {
  const actif = (e.detail as { checked: boolean }).checked;
  await activerNotifications(actif);
  message.value = actif ? 'Notifications activées.' : 'Notifications désactivées.';
};

const envoyerTest = async () => {
  message.value = '';
  await planifierNotification({
    titre: 'BeautyShop',
    corps: 'Ceci est une notification de test. Tout fonctionne !',
    delaiSecondes: 1,
    identifiant: 999001,
  });
  message.value = 'Notification envoyée.';
};
</script>

<style scoped>
.notifications-page .settings-list { margin: 0; }
.notifications-page .info-block { padding: 20px 16px; }
.notifications-page .info-text { color: var(--text-light); font-size: .9rem; margin-bottom: 16px; }
.notifications-page .test-btn { margin-top: 4px; }
.notifications-page .message { margin-top: 14px; color: var(--primary); font-size: .88rem; text-align: center; }
</style>