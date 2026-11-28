<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/accueil" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>Connexion</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="auth-page">
      <form @submit.prevent="gererSoumission" class="formulaire-auth">
        <div class="marque">
          <div class="logo-marque">B</div>
          <h1>Connexion</h1>
          <p>Bon retour parmi nous</p>
        </div>
        <div class="champ">
          <ion-item lines="none" :class="{ 'champ-invalide': soumis && erreurs.email }">
            <ion-input v-model="email" placeholder="E-mail" type="email" autocapitalize="none" autocomplete="email"></ion-input>
          </ion-item>
          <p v-if="soumis && erreurs.email" class="message-erreur">{{ erreurs.email }}</p>
        </div>
        <div class="champ">
          <ion-item lines="none" :class="{ 'champ-invalide': soumis && erreurs.motDePasse }">
            <ion-input v-model="motDePasse" placeholder="Mot de passe" :type="motDePasseVisible ? 'text' : 'password'" autocomplete="current-password"></ion-input>
            <ion-button slot="end" type="button" fill="clear" class="password-toggle" :aria-label="motDePasseVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'" @click="motDePasseVisible = !motDePasseVisible">
              <ion-icon slot="icon-only" :icon="motDePasseVisible ? eyeOffOutline : eyeOutline"></ion-icon>
            </ion-button>
          </ion-item>
          <p v-if="soumis && erreurs.motDePasse" class="message-erreur">{{ erreurs.motDePasse }}</p>
        </div>
        <div class="mdp-oublie">
          <a href="#" class="lien-mdp-oublie">Mot de passe oublié ?</a>
        </div>
        <ion-button expand="block" type="submit" :disabled="chargement">Se connecter</ion-button>
        <p class="separateur"><span>ou</span></p>
        <ion-button type="button" expand="block" fill="outline" @click="allerInscription">Créer un compte</ion-button>
      </form>
      <p v-if="erreur" class="erreur" role="alert">{{ erreur }}</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAuth } from '@/composables/useAuth';
import { useRouter } from 'vue-router';
import { verifierCompteLocal } from '@/services/stockage';
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonItem, IonInput, IonButton, IonIcon,
} from '@ionic/vue';
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';

const { connecter } = useAuth();
const router = useRouter();

const email = ref('');
const motDePasse = ref('');
const motDePasseVisible = ref(false);
const chargement = ref(false);
const erreur = ref('');
const soumis = ref(false);
const erreurs = computed(() => ({
  email: !email.value.trim()
    ? 'L’adresse e-mail est obligatoire.'
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
      ? ''
      : 'Saisissez une adresse e-mail valide.',
  motDePasse: motDePasse.value ? '' : 'Le mot de passe est obligatoire.',
}));

const gererSoumission = async () => {
  erreur.value = '';
  soumis.value = true;
  if (Object.values(erreurs.value).some(Boolean)) return;

  chargement.value = true;
  try {
    const utilisateur = await verifierCompteLocal(email.value, motDePasse.value);
    if (!utilisateur) {
      erreur.value = 'Compte introuvable ou mot de passe incorrect. Créez d’abord un compte sur cet appareil.';
      return;
    }
    await connecter(utilisateur, 'demo-token-local');
    await router.push('/accueil');
  } catch (e) {
    erreur.value = 'Impossible de vérifier le compte sur cet appareil.';
  } finally {
    chargement.value = false;
  }
};

const allerInscription = () => router.push('/inscription');
</script>
