<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/accueil" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Mon profil</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="profil-page">
      <div class="profile-header">
        <div class="avatar" :style="{ backgroundImage: 'url(' + avatar + ')' }">{{ initial }}</div>
        <div class="profile-info">
          <h2>{{ name }}</h2>
          <p>{{ email }}</p>
        </div>
        <ion-button fill="clear" color="primary" :router-link="{ name: 'connexion' }" class="edit-btn">Modifier</ion-button>
      </div>
      <ion-list lines="full" class="settings-list">
        <ion-item button :router-link="{ name: 'mes-commandes' }" class="setting-item">
          <ion-icon slot="start" :icon="documentOutline" color="primary"></ion-icon>
          <ion-label>Mes commandes</ion-label>
          <ion-icon slot="end" :icon="chevronForward" color="medium"></ion-icon>
        </ion-item>
        <ion-item button @click="toggleNotifications" class="setting-item">
          <ion-icon slot="start" :icon="notificationsOutline" color="primary"></ion-icon>
          <ion-label>Notifications</ion-label>
          <ion-toggle slot="end" :checked="notifications" @ion-change="toggleNotifications"></ion-toggle>
        </ion-item>
        <ion-item button @click="deconnecter" class="setting-item danger">
          <ion-icon slot="start" :icon="logOutOutline" color="danger"></ion-icon>
          <ion-label>Déconnexion</ion-label>
        </ion-item>
      </ion-list>
      <div class="app-info">
        <p>BeautyShop · Maquette nude</p>
        <p>Version 1.0.0</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAuth } from '@/composables/useAuth';
import { useRouter } from 'vue-router';
import { IonIcon, IonToggle, IonItem, IonLabel, IonList } from '@ionic/vue';
import { documentOutline, notificationsOutline, chevronForward, logOutOutline } from 'ionicons/icons';

const { donneesUtilisateur, deconnecter: deconnecterAuth } = useAuth();
const router = useRouter();

const name = computed(() => donneesUtilisateur.value?.nom || 'Cliente');
const email = computed(() => donneesUtilisateur.value?.email || '');
const avatar = computed(() => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80');
const initial = computed(() => name.value.charAt(0).toUpperCase());
const notifications = ref(true);

const toggleNotifications = () => {
  notifications.value = !notifications.value;
};

const deconnecter = () => {
  deconnecterAuth();
  router.push('/connexion');
};
</script>

<style scoped>
.profil-page {
  background: var(--background);
}
.profile-header {
  display: flex;
  align-items: center;
  padding: 20px 16px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  background: var(--muted);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--primary);
  margin-right: 14px;
  flex-shrink: 0;
  border: 1px solid var(--border);
}
.profile-info h2 {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
  margin: 0 0 2px 0;
}
.profile-info p {
  font-size: 0.85rem;
  color: var(--text-light);
  margin: 0;
}
.edit-btn {
  margin-left: auto;
  font-weight: 600;
}
.settings-list {
  --background: var(--background);
  margin-top: 16px;
}
.setting-item {
  --background: var(--surface);
  --border-radius: 14px;
  margin: 0 16px 8px 16px !important;
}
.setting-item.danger {
  color: var(--error);
}
.app-info {
  text-align: center;
  padding: 30px 16px;
  color: var(--text-light);
  font-size: 0.85rem;
}
.app-info p {
  margin: 4px 0;
}
</style>