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
  if (value) {
    try {
      commandes.value = JSON.parse(value);
    } catch {
      commandes.value = [];
    }
  }
}

async function sauvegarderCommandes(): Promise<void> {
  await Preferences.set({ key: CLE_COMMANDES, value: JSON.stringify(commandes.value) });
}

function ajouterCommande(commande: Commande): void {
  commandes.value.unshift(commande);
  sauvegarderCommandes();
}

function obtenirCommande(id: string): Commande | undefined {
  return commandes.value.find(c => c.id === id);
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