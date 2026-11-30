import { ref, computed } from 'vue';
import { addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { useAuth } from '@/composables/useAuth';
import type { Commande } from '@/types';

const commandes = ref<Commande[]>([]);
const { donneesUtilisateur } = useAuth();
const commandesUtilisateur = computed(() => commandes.value.filter(c => c.utilisateurId === donneesUtilisateur.value?.uid));

async function chargerCommandes(): Promise<void> {
  const uid = donneesUtilisateur.value?.uid;
  if (!uid) { commandes.value = []; return; }
  const resultat = await getDocs(query(collection(db, 'commandes'), where('utilisateurId', '==', uid)));
  commandes.value = resultat.docs
    .map(document => ({ id: document.id, ...document.data() }) as Commande)
    .sort((a, b) => b.dateCreation.localeCompare(a.dateCreation));
}

async function ajouterCommande(commande: Commande): Promise<void> {
  if (!donneesUtilisateur.value || commande.utilisateurId !== donneesUtilisateur.value.uid) {
    throw new Error('La commande doit appartenir à l’utilisateur connecté.');
  }
  const { id: _id, ...donnees } = commande;
  const reference = await addDoc(collection(db, 'commandes'), donnees);
  commandes.value.unshift({ ...commande, id: reference.id });
}

function obtenirCommande(id: string): Commande | undefined {
  return commandesUtilisateur.value.find(c => c.id === id);
}

export function useCommandes() {
  return { commandes, commandesUtilisateur, chargerCommandes, ajouterCommande, obtenirCommande };
}
