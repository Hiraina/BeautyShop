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
          <h2>{{ editMode ? nomModif : name }}</h2>
          <p>{{ email }}</p>
        </div>
        <ion-button
          v-if="!editMode"
          fill="clear"
          color="primary"
          @click="activerEdition"
          class="edit-btn"
        >Modifier</ion-button>
      </div>

      <div v-if="editMode" class="edit-form">
        <ion-item lines="none">
          <ion-input
            slot="start"
            v-model="nomModif"
            placeholder="Nom"
            type="text"
            autocapitalize="words"
          ></ion-input>
        </ion-item>
        <div class="edit-actions">
          <ion-button fill="outline" @click="annulerEdition" class="cancel-btn">Annuler</ion-button>
          <ion-button expand="block" @click="sauvegarderProfil" :disabled="chargement" class="save-btn">Enregistrer</ion-button>
        </div>
        <p v-if="erreurProfil" class="erreur">{{ erreurProfil }}</p>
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
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonButton,
  IonIcon, IonToggle, IonItem, IonLabel, IonList, IonInput,
} from '@ionic/vue';
import { documentOutline, notificationsOutline, chevronForward, logOutOutline } from 'ionicons/icons';

const { donneesUtilisateur, deconnecter: deconnecterAuth, mettreAJourProfil } = useAuth();
const router = useRouter();

const name = computed(() => donneesUtilisateur.value?.nom || 'Cliente');
const email = computed(() => donneesUtilisateur.value?.email || '');
const avatar = computed(() => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80');
const initial = computed(() => name.value.charAt(0).toUpperCase());
const notifications = ref(true);

const editMode = ref(false);
const nomModif = ref('');
const chargement = ref(false);
const erreurProfil = ref('');

const activerEdition = () => {
  nomModif.value = name.value;
  erreurProfil.value = '';
  editMode.value = true;
};

const annulerEdition = () => {
  nomModif.value = name.value;
  erreurProfil.value = '';
  editMode.value = false;
};

const sauvegarderProfil = async () => {
  erreurProfil.value = '';
  if (!nomModif.value.trim()) {
    erreurProfil.value = 'Le nom est obligatoire.';
    return;
  }
  chargement.value = true;
  try {
    await mettreAJourProfil({ nom: nomModif.value.trim() });
    editMode.value = false;
  } catch {
    erreurProfil.value = 'Impossible d\'enregistrer les modifications.';
  } finally {
    chargement.value = false;
  }
};

const toggleNotifications = () => {
  notifications.value = !notifications.value;
};

const deconnecter = () => {
  deconnecterAuth();
  router.push('/connexion');
};
</script>
