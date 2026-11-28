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
        <div class="champ">
          <ion-item lines="none" :class="{ 'champ-invalide': soumis && erreurs.prenom }">
            <ion-input v-model="prenom" placeholder="Prénom" type="text" autocapitalize="words"></ion-input>
          </ion-item>
          <p v-if="soumis && erreurs.prenom" class="message-erreur">{{ erreurs.prenom }}</p>
        </div>
        <div class="champ">
          <ion-item lines="none">
            <ion-input v-model="nom" placeholder="Nom (facultatif)" type="text" autocapitalize="words"></ion-input>
          </ion-item>
        </div>
        <div class="champ">
          <ion-item lines="none" :class="{ 'champ-invalide': soumis && erreurs.email }">
            <ion-input v-model="email" placeholder="E-mail" type="email" autocapitalize="none" autocomplete="email"></ion-input>
          </ion-item>
          <p v-if="soumis && erreurs.email" class="message-erreur">{{ erreurs.email }}</p>
        </div>
        <div class="champ">
          <ion-item lines="none" :class="{ 'champ-invalide': soumis && erreurs.motDePasse }">
            <ion-input v-model="motDePasse" placeholder="Mot de passe (8 caractères minimum)" :type="motDePasseVisible ? 'text' : 'password'" autocomplete="new-password"></ion-input>
            <ion-button slot="end" type="button" fill="clear" class="password-toggle" :aria-label="motDePasseVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'" @click="motDePasseVisible = !motDePasseVisible">
              <ion-icon slot="icon-only" :icon="motDePasseVisible ? eyeOffOutline : eyeOutline"></ion-icon>
            </ion-button>
          </ion-item>
          <p v-if="soumis && erreurs.motDePasse" class="message-erreur">{{ erreurs.motDePasse }}</p>
        </div>
        <div class="form-note">
          <ion-checkbox slot="start" :checked="conditions" @ion-change="conditions = $event.detail.checked"></ion-checkbox>
          <span class="note-text">J'accepte les <a href="#" class="note-lien">conditions d'utilisation</a></span>
        </div>
        <p v-if="soumis && erreurs.conditions" class="message-erreur erreur-conditions">{{ erreurs.conditions }}</p>
        <ion-button expand="block" type="submit" :disabled="chargement">Créer mon compte</ion-button>
        <p class="separateur"><span>ou</span></p>
        <ion-button type="button" expand="block" fill="outline" @click="allerConnexion">Je possède déjà un compte</ion-button>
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
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonItem, IonInput, IonButton, IonCheckbox, IonIcon,
} from '@ionic/vue';
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';

const { connecter } = useAuth();
const router = useRouter();

const prenom = ref('');
const nom = ref('');
const email = ref('');
const motDePasse = ref('');
const motDePasseVisible = ref(false);
const conditions = ref(false);
const chargement = ref(false);
const erreur = ref('');
const soumis = ref(false);
const erreurs = computed(() => ({
  prenom: prenom.value.trim() ? '' : 'Le prénom est obligatoire.',
  email: !email.value.trim()
    ? 'L’adresse e-mail est obligatoire.'
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
      ? ''
      : 'Saisissez une adresse e-mail valide.',
  motDePasse: motDePasse.value.length < 8
    ? 'Le mot de passe doit contenir au moins 8 caractères.'
    : '',
  conditions: conditions.value ? '' : 'Veuillez accepter les conditions d’utilisation.',
}));

const gererSoumission = async () => {
  erreur.value = '';
  soumis.value = true;
  if (Object.values(erreurs.value).some(Boolean)) return;

  chargement.value = true;
  try {
    const utilisateur = await creerCompteLocal(prenom.value, nom.value, email.value, motDePasse.value);
    await connecter(utilisateur, 'demo-token-local');
    await router.push('/accueil');
  } catch (e) {
    erreur.value = e instanceof Error && e.message === 'EMAIL_DEJA_UTILISE'
      ? 'Un compte existe déjà avec cette adresse e-mail.'
      : 'Impossible de créer le compte sur cet appareil.';
  } finally {
    chargement.value = false;
  }
};

const allerConnexion = () => router.push('/connexion');
</script>
