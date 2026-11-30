import { ref, computed } from 'vue';
import type { Produit } from '@/types';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/services/firebase';

const produits = ref<Produit[]>([]);
const categories = ref<{ cle: string; label: string }[]>([]);

const categorieParId: Record<string, Produit['categorie']> = {
  CAT001: 'soin', CAT002: 'maquillage', CAT003: 'parfum', CAT004: 'cheveux', CAT005: 'corps',
};

const imageParNom: Record<string, string> = {
  'creme-visage.jpg': '/images/produits/visage/creme-visage.jpg',
  'creme-visage-2.jpg': '/images/produits/visage/serum-eclat.jpg',
  'serum-eclat.jpg': '/images/produits/visage/serum-eclat.jpg',
  'rouge-a-levres.jpg': '/images/produits/maquillage/rouge-a-levres.jpg',
  'palette-maquillage.jpg': '/images/produits/maquillage/palette-nude.jpg',
  'palette-nude.jpg': '/images/produits/maquillage/palette-nude.jpg',
  'huile-capillaire.jpg': '/images/produits/cheveux/huile-capillaire.jpg',
  'gel-douche.jpg': '/images/produits/corps/gel-douche.jpg',
  'parfum-nude.jpg': '/images/produits/parfums/parfum-nude.jpg',
  'parfum-flacon-rose.jpg': '/images/produits/parfums/parfum-flacon-rose.jpg',
  'masque-visage.jpg': '/images/produits/visage/masque-visage.jpg',
  'coffret-soin-visage.jpg': '/images/produits/visage/coffret-soin-visage.jpg',
  'poudre-libre.jpg': '/images/produits/maquillage/poudre-libre.jpg',
  'lait-corps.jpg': '/images/produits/corps/lait-corps.jpg',
  'shampoing.jpg': '/images/produits/cheveux/shampoing.jpg',
  'vernis-nude.jpg': '/images/produits/maquillage/rouge-a-levres.jpg',
};

function imageLocale(valeur: unknown): string {
  if (typeof valeur !== 'string' || !valeur) return '';
  if (valeur.startsWith('data:')) return valeur;
  const nom = valeur.split(/[/?#]/).filter(Boolean).pop()?.toLowerCase() ?? '';
  return imageParNom[nom] ?? (/^https?:\/\//.test(valeur) ? valeur : '');
}

async function chargerCatalogue(): Promise<void> {
  const [cats, items] = await Promise.all([
    getDocs(collection(db, 'categories')),
    getDocs(collection(db, 'produits')),
  ]);
  const nomsCategories = new Map(cats.docs.map(document => [document.id, String(document.data().nom ?? '')]));
  categories.value = cats.docs.map(document => ({
    cle: categorieParId[document.id] ?? document.id,
    label: String(document.data().nom ?? document.id),
  }));
  produits.value = items.docs.map(document => {
      const data = document.data();
      const categorieId = String(data.categorie_id ?? '');
      const nomCategorie = nomsCategories.get(categorieId)?.toLocaleLowerCase('fr') ?? '';
      const categorie = categorieParId[categorieId]
        ?? (nomCategorie.includes('maquillage') ? 'maquillage'
          : nomCategorie.includes('parfum') ? 'parfum'
            : nomCategorie.includes('cheveux') ? 'cheveux'
              : nomCategorie.includes('corps') ? 'corps' : 'soin');
      return {
        id: document.id,
        nom: String(data.nom ?? ''),
        description: String(data.description ?? ''),
        prix: Number(data.prix ?? 0),
        ancienPrix: data.ancien_prix == null ? undefined : Number(data.ancien_prix),
        categorie,
        image: imageLocale(data.image),
        images: Array.isArray(data.images) ? data.images.map(imageLocale) : undefined,
        note: Number(data.note ?? 0),
        avis: Number(data.nombre_avis ?? 0),
        enStock: data.disponible !== false,
        nouveau: data.nouveaute === true,
        nude: data.style_nude === true,
    } satisfies Produit;
  });
}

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
  return { produits, categories, recherche, categorieSelectionnee, tri, produitsFiltres, obtenirProduit, chargerCatalogue };
}
