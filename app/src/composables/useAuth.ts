import { ref, computed } from 'vue';
import {
  sauvegarderSession,
  chargerSession,
  effacerSession,
  compteLocalExiste,
  mettreAJourCompteLocal,
} from '@/services/stockage';
import type { Utilisateur } from '@/types';

const utilisateur = ref<Utilisateur | null>(null);
const jeton = ref<string | null>(null);
const chargement = ref(false);
const erreur = ref('');

const estAuthentifie = computed(() => !!utilisateur.value);
const donneesUtilisateur = computed(() => utilisateur.value);

async function initialiserAuth(): Promise<void> {
  chargement.value = true;
  try {
    const session = await chargerSession();
    const sessionValide = session.jeton === 'demo-token-local'
      && session.utilisateur !== null
      && await compteLocalExiste(session.utilisateur.uid);
    utilisateur.value = sessionValide ? session.utilisateur : null;
    jeton.value = sessionValide ? session.jeton : null;
    if (!sessionValide && (session.utilisateur !== null || session.jeton !== null)) await effacerSession();
  } finally {
    chargement.value = false;
  }
}

async function connecter(u: Utilisateur, t: string): Promise<void> {
  await sauvegarderSession(u, t);
  utilisateur.value = u;
  jeton.value = t;
}

async function mettreAJourProfil(misesAJour: {
  prenom?: string;
  nom?: string;
  email?: string;
  motDePasse?: string;
  avatar?: string;
}): Promise<void> {
  if (!utilisateur.value) {
    throw new Error('Utilisateur non connecté.');
  }
  const nouveau = await mettreAJourCompteLocal(utilisateur.value.email, misesAJour);
  utilisateur.value = nouveau;
  await sauvegarderSession(nouveau, jeton.value!);
}

function deconnecter(): void {
  utilisateur.value = null;
  jeton.value = null;
  effacerSession();
}

function definirErreur(msg: string): void {
  erreur.value = msg;
}

function effacerErreur(): void {
  erreur.value = '';
}

export function useAuth() {
  return {
    utilisateur,
    donneesUtilisateur,
    jeton,
    estAuthentifie,
    chargement,
    erreur,
    initialiserAuth,
    connecter,
    mettreAJourProfil,
    deconnecter,
    definirErreur,
    effacerErreur,
  };
}