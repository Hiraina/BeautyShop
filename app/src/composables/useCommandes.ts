import { ref, computed } from 'vue';
import { Preferences } from '@capacitor/preferences';
import { useAuth } from '@/composables/useAuth';
import type { Commande } from '@/types';

const CLE_COMMANDES = 'beautyshop_commandes';

const commandes = ref<Commande[]>([]);
const { donneesUtilisateur } = useAuth();

const commandesUtilisateur = computed(() =>
  commandes.value.filter(c => c.utilisateurId === donneesUtilisateur.value?.uid),
);

async function chargerCommandes(): Promise<void> {
  const { value } = await Preferences.get({ key: CLE_COMMANDES });
  if (!value) {
    commandes.value = [];
    return;
  }
  try {
    const donnees: unknown = JSON.parse(value);
    commandes.value = Array.isArray(donnees)
      ? donnees.filter((commande): commande is Commande =>
          commande !== null
          && typeof commande === 'object'
          && typeof commande.id === 'string'
          && typeof commande.utilisateurId === 'string',
        )
      : [];
  } catch {
    commandes.value = [];
  }
}

async function sauvegarderCommandes(): Promise<void> {
  await Preferences.set({ key: CLE_COMMANDES, value: JSON.stringify(commandes.value) });
}

async function ajouterCommande(commande: Commande): Promise<void> {
  if (!donneesUtilisateur.value || commande.utilisateurId !== donneesUtilisateur.value.uid) {
    throw new Error('La commande doit être liée à l’utilisateur connecté.');
  }
  commandes.value.unshift(commande);
  await sauvegarderCommandes();
}

function obtenirCommande(id: string): Commande | undefined {
  return commandesUtilisateur.value.find(c => c.id === id);
}

export function useCommandes() {
  return {
    commandes,
    commandesUtilisateur,
    chargerCommandes,
    ajouterCommande,
    obtenirCommande,
  };
}
