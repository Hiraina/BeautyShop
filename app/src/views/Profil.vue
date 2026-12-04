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
        <div style="display:flex; align-items:center; gap:12px; padding:18px 16px; background:var(--surface); border-bottom:1px solid var(--border);">
          <div class="avatar-label" style="position:relative; display:inline-block;">
          <img :src="avatarApercu || avatarUrl" class="avatar-petit" alt="Photo de profil" style="width:88px; height:88px; object-fit:cover; border-radius:50%;" />
          <input id="avatar-input" type="file" accept="image/*" @change="choisirAvatar" class="avatar-input" style="display:none" />
          <label v-if="editMode" for="avatar-input" style="position:absolute; bottom:2px; right:2px; width:32px; height:32px; border-radius:50%; background:var(--primary); display:flex; align-items:center; justify-content:center; color:#fff; font-size:13px; box-shadow:0 2px 6px rgba(0,0,0,0.2); cursor:pointer;">
            <ion-icon :icon="createOutline" style="font-size:16px;"></ion-icon>
          </label>
          </div>
          <div class="profile-info" style="flex:1;">
            <h2>{{ editMode ? `${prenomModif} ${nomModif}`.trim() : name }}</h2>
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
      </div>

      <div v-if="editMode" class="edit-form">
        <ion-item lines="none">
          <ion-input
            slot="start"
            v-model="prenomModif"
            placeholder="Prénom"
            type="text"
            autocapitalize="words"
          ></ion-input>
        </ion-item>
        <ion-item lines="none">
          <ion-input
            slot="start"
            v-model="nomModif"
            placeholder="Nom"
            type="text"
            autocapitalize="words"
          ></ion-input>
        </ion-item>
        <ion-item lines="none">
          <ion-input
            slot="start"
            v-model="emailModif"
            placeholder="E-mail"
            type="email"
            autocapitalize="none"
          ></ion-input>
        </ion-item>
        <ion-item lines="none">
          <ion-input
            slot="start"
            v-model="motDePasseModif"
            placeholder="Mot de passe (laisser vide pour conserver le mot de passe actuel)"
            :type="motDePasseVisible ? 'text' : 'password'"
            autocomplete="new-password"
          ></ion-input>
          <ion-button slot="end" type="button" fill="clear" class="password-toggle" @click="motDePasseVisible = !motDePasseVisible">
            <ion-icon slot="icon-only" :icon="motDePasseVisible ? eyeOffOutline : eyeOutline"></ion-icon>
          </ion-button>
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
        <ion-item button :router-link="{ name: 'notifications' }" class="setting-item">
          <ion-icon slot="start" :icon="notificationsOutline" color="primary"></ion-icon>
          <ion-label>Notifications</ion-label>
          <ion-icon slot="end" :icon="chevronForward" color="medium"></ion-icon>
        </ion-item>
        <ion-item button @click="deconnecter" class="setting-item danger">
          <ion-icon slot="start" :icon="logOutOutline" color="danger"></ion-icon>
          <ion-label>Déconnexion</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAuth } from '@/composables/useAuth';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonInput,
} from '@ionic/vue';
import { documentOutline, notificationsOutline, chevronForward, logOutOutline, eyeOutline, eyeOffOutline, createOutline } from 'ionicons/icons';

const { donneesUtilisateur, deconnecter: deconnecterAuth, mettreAJourProfil } = useAuth();
const router = useRouter();

const name = computed(() => donneesUtilisateur.value?.nom || 'Cliente');
const email = computed(() => donneesUtilisateur.value?.email || '');
const DEFAULT_AVATAR = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="%23e5e0da"/><circle cx="100" cy="70" r="30" fill="%23f7f5f2"/><ellipse cx="100" cy="140" rx="50" ry="40" fill="%23e5e0da"/></svg>';
const avatarUrl = computed(() => donneesUtilisateur.value?.avatar || DEFAULT_AVATAR);
const initial = computed(() => name.value.charAt(0).toUpperCase());

const editMode = ref(false);
const prenomModif = ref('');
const nomModif = ref('');
const emailModif = ref('');
const motDePasseModif = ref('');
const motDePasseVisible = ref(false);
const chargement = ref(false);
const erreurProfil = ref('');
const avatarFile = ref<File | null>(null);
const avatarApercu = ref('');
const avatarInput = ref<HTMLInputElement | null>(null);

const activerEdition = () => {
  const nomComplet = name.value.split(' ');
  prenomModif.value = nomComplet[0] || '';
  nomModif.value = nomComplet.slice(1).join(' ') || '';
  emailModif.value = email.value;
  motDePasseModif.value = '';
  motDePasseVisible.value = false;
  erreurProfil.value = '';
  editMode.value = true;
};

const annulerEdition = () => {
  prenomModif.value = '';
  nomModif.value = name.value;
  emailModif.value = email.value;
  motDePasseModif.value = '';
  avatarFile.value = null;
  avatarApercu.value = '';
  erreurProfil.value = '';
  editMode.value = false;
};

const choisirAvatar = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;
  const fichier = input.files[0];
  if (!fichier.type.startsWith('image/')) {
    erreurProfil.value = 'Veuillez choisir une image valide.';
    return;
  }
  avatarFile.value = fichier;
  const lecteur = new FileReader();
  lecteur.onload = () => { avatarApercu.value = lecteur.result as string; };
  lecteur.readAsDataURL(fichier);
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sauvegarderProfil = async () => {
  erreurProfil.value = '';
  if (!prenomModif.value.trim() && !nomModif.value.trim()) {
    erreurProfil.value = 'Le nom est obligatoire.';
    return;
  }
  if (!emailModif.value.trim()) {
    erreurProfil.value = "L'e-mail est obligatoire.";
    return;
  }
  if (!EMAIL_REGEX.test(emailModif.value.trim())) {
    erreurProfil.value = 'Veuillez saisir une adresse e-mail valide.';
    return;
  }
  if (motDePasseModif.value && motDePasseModif.value.length < 8) {
    erreurProfil.value = 'Le mot de passe doit contenir au moins 8 caractères.';
    return;
  }

  let fichierAvatar: File | undefined;
  if (avatarFile.value) fichierAvatar = avatarFile.value;

  chargement.value = true;
  try {
    await mettreAJourProfil({
      prenom: prenomModif.value.trim() || undefined,
      nom: nomModif.value.trim() || undefined,
      email: emailModif.value.trim() || undefined,
      motDePasse: motDePasseModif.value.trim() || undefined,
      fichierAvatar,
    });
    editMode.value = false;
    avatarApercu.value = '';
    avatarFile.value = null;
  } catch (e) {
    console.error('Erreur sauvegarde profil :', e);
    if (e instanceof Error && e.message === 'EMAIL_DEJA_UTILISE') {
      erreurProfil.value = 'Un compte existe déjà avec cette adresse e-mail.';
    } else {
      erreurProfil.value = 'Impossible d\'enregistrer les modifications.';
    }
  } finally {
    chargement.value = false;
  }
};

const deconnecter = async () => {
  await deconnecterAuth();
  router.push('/connexion');
};
</script>
