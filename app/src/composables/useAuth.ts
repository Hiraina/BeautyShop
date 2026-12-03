import { ref, computed } from 'vue';
import { attendreUtilisateurFirebase, deconnecterFirebase, modifierProfilFirebase, televerserAvatar } from '@/services/authFirebase';
import type { Utilisateur } from '@/types';

const utilisateur = ref<Utilisateur | null>(null);
const chargement = ref(false);
const erreur = ref('');
let initialisation: Promise<void> | null = null;

const estAuthentifie = computed(() => utilisateur.value !== null);
const donneesUtilisateur = computed(() => utilisateur.value);

async function initialiserAuth(): Promise<void> {
  if (initialisation) return initialisation;
  chargement.value = true;
  initialisation = attendreUtilisateurFirebase()
    .then(resultat => { utilisateur.value = resultat; })
    .finally(() => { chargement.value = false; });
  try { await initialisation; } catch (cause) { initialisation = null; throw cause; }
}

function connecter(u: Utilisateur): void { utilisateur.value = u; }

async function mettreAJourProfil(misesAJour: {
  prenom?: string;
  nom?: string;
  email?: string;
  motDePasse?: string;
  avatar?: string;
  fichierAvatar?: File;
}): Promise<void> {
  if (!utilisateur.value) throw new Error('Utilisateur non connecté.');
  const nomComplet = misesAJour.prenom !== undefined
    ? [misesAJour.prenom, misesAJour.nom ?? ''].filter(Boolean).join(' ').trim()
    : misesAJour.nom;
  let avatar = misesAJour.avatar;
  if (misesAJour.fichierAvatar) {
    avatar = await televerserAvatar(utilisateur.value.uid, misesAJour.fichierAvatar);
  }
  utilisateur.value = await modifierProfilFirebase(utilisateur.value, {
    nom: nomComplet,
    email: misesAJour.email,
    motDePasse: misesAJour.motDePasse,
    avatar,
  });
}

async function deconnecter(): Promise<void> {
  await deconnecterFirebase();
  utilisateur.value = null;
  initialisation = null;
}

function definirErreur(msg: string): void { erreur.value = msg; }
function effacerErreur(): void { erreur.value = ''; }

export function useAuth() {
  return {
    utilisateur, donneesUtilisateur, estAuthentifie, chargement, erreur,
    initialiserAuth, connecter, mettreAJourProfil, deconnecter, definirErreur, effacerErreur,
  };
}
