import { ref, computed } from 'vue';
import catalogue from '@/data/produits.json';
import type { Produit } from '@/types';

const produits = ref<Produit[]>(catalogue.map(produit => ({
  ...produit,
  categorie: produit.categorie as Produit['categorie'],
})));
const categories = ref([
  { cle: 'soin', label: 'Soin du visage' },
  { cle: 'maquillage', label: 'Maquillage' },
  { cle: 'parfum', label: 'Parfum' },
  { cle: 'cheveux', label: 'Cheveux' },
  { cle: 'corps', label: 'Corps' },
]);

const recherche = ref('');
const categorieSelectionnee = ref<string>();
const tri = ref<'aucun' | 'prix-croissant' | 'prix-decroissant'>('aucun');

const produitsFiltres = computed(() => produits.value
  .filter(p => p.nom.toLowerCase().includes(recherche.value.toLowerCase()))
  .filter(p => !categorieSelectionnee.value || p.categorie === categorieSelectionnee.value)
  .sort((a, b) => tri.value === 'prix-croissant' ? a.prix - b.prix : tri.value === 'prix-decroissant' ? b.prix - a.prix : 0));

function obtenirProduit(id: string): Produit | undefined {
  return produits.value.find(p => p.id === id);
}

export function useProduits() {
  return { produits, categories, recherche, categorieSelectionnee, tri, produitsFiltres, obtenirProduit };
}
