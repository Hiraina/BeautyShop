<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/accueil" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Inscription</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="auth-page">
      <form @submit.prevent="gererSoumission" class="formulaire-auth">
        <div class="marque">
          <div class="logo-marque">B</div>
          <h1>Créer un compte</h1>
          <p>Rejoignez BeautyShop</p>
        </div>

        <div class="avatar-champ">
          <label class="avatar-label" style="position:relative; display:inline-block;">
            <img :src="avatarPreview" class="avatar-preview" alt="Photo de profil" />
            <input type="file" accept="image/*" @change="choisirAvatar" class="avatar-input" style="display:none" />
            <div style="position:absolute; bottom:2px; right:2px; width:28px; height:28px; border-radius:50%; background:var(--primary); display:flex; align-items:center; justify-content:center; color:#fff; font-size:13px; box-shadow:0 2px 6px rgba(0,0,0,0.2);">
              <ion-icon name="create-outline" style="font-size:14px;"></ion-icon>
            </div>
          </label>
        </div>

        <ion-item lines="none">
          <ion-input v-model="nom" placeholder="Nom et prénom" type="text" autocapitalize="words" required></ion-input>
        </ion-item>
        <ion-item lines="none">
          <ion-input v-model="email" placeholder="E-mail" type="email" autocapitalize="none" required></ion-input>
        </ion-item>
        <ion-item lines="none">
          <ion-input v-model="motDePasse" placeholder="Mot de passe" type="password" required></ion-input>
        </ion-item>
        <div class="form-note">
          <ion-checkbox slot="start" :checked="conditions" @ion-change="conditions = $event.detail.checked"></ion-checkbox>
          <span class="note-text">J'accepte les <a href="#" class="note-lien">conditions d'utilisation</a></span>
        </div>
        <ion-button expand="block" type="submit" :disabled="chargement">Créer mon compte</ion-button>
        <p class="separateur"><span>ou</span></p>
        <ion-button expand="block" fill="outline" @click="allerConnexion">Je possède déjà un compte</ion-button>
      </form>
      <p v-if="erreur" class="erreur">{{ erreur }}</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAuth } from '@/composables/useAuth';
import { useRouter } from 'vue-router';
import { creerCompteLocal } from '@/services/stockage';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonCheckbox,
  IonIcon,
} from '@ionic/vue';

const DEFAULT_AVATAR = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="%23e5e0da"/><circle cx="100" cy="70" r="30" fill="%23f7f5f2"/><ellipse cx="100" cy="140" rx="50" ry="40" fill="%23e5e0da"/></svg>';

const { connecter } = useAuth();
const router = useRouter();

const nom = ref('');
const email = ref('');
const motDePasse = ref('');
const conditions = ref(false);
const chargement = ref(false);
const erreur = ref('');
const avatarFile = ref<File | null>(null);
const avatarPreview = ref<string>(DEFAULT_AVATAR);

const choisirAvatar = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;
  const file = input.files[0];
  avatarFile.value = file;
  const reader = new FileReader();
  reader.onload = () => { avatarPreview.value = reader.result as string; };
  reader.readAsDataURL(file);
};

const gererSoumission = async () => {
  erreur.value = '';
  if (!nom.value.trim() || !email.value.trim() || !motDePasse.value) {
    erreur.value = 'Veuillez remplir tous les champs.';
    return;
  }
  if (!conditions.value) {
    erreur.value = 'Veuillez accepter les conditions d’utilisation pour continuer.';
    return;
  }

  chargement.value = true;
  try {
    await new Promise(r => setTimeout(r, 900));
    let avatarData: string | undefined;
    if (avatarFile.value) avatarData = avatarPreview.value;
    const utilisateur = await creerCompteLocal(nom.value.trim(), '', email.value.trim(), motDePasse.value, avatarData);
    await connecter(utilisateur, 'demo-token');
    await router.push('/accueil');
  } catch (e) {
    erreur.value = 'Impossible de créer le compte ou d’enregistrer la session.';
  } finally {
    chargement.value = false;
  }
};

const allerConnexion = () => router.push('/connexion');
</script>
