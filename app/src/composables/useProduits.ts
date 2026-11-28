import { ref, computed } from 'vue';
import type { Produit, ArticlePanier } from '@/types';

const produits = ref<Produit[]>([
  {
    id: 'p1',
    nom: 'Crème Visage Nude',
    description: 'Hydratation douce au beurre de karité pour un éclat naturel.',
    prix: 28,
    categorie: 'soin',
    image: 'https://images.unsplash.com/photo-1620913560327-9e3978eaa659?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1620913560327-9e3978eaa659?w=600&q=80',
      'https://images.unsplash.com/photo-1556228578-0d85b6f9e163?w=600&q=80'
    ],
    note: 4.8,
    avis: 124,
    enStock: true,
    nouveau: true,
    nude: true
  },
  {
    id: 'p2',
    nom: 'Sérum Éclat Rose',
    description: 'Sérum illuminateur à l\'extrait de rose pour un teint lumineux.',
    prix: 42,
    ancienPrix: 49,
    categorie: 'soin',
    image: 'https://images.unsplash.com/photo-1602783645116-a847d499e6d1?w=600&q=80',
    note: 4.9,
    avis: 89,
    enStock: true,
    nude: true
  },
  {
    id: 'p3',
    nom: 'Rouge à Lèvres Nude',
    description: 'Finition mate veloutée, teinte nude beige, longue tenue.',
    prix: 22,
    categorie: 'maquillage',
    image: 'https://images.unsplash.com/photo-1586495138961-a3fa07a54908?w=600&q=80',
    note: 4.7,
    avis: 210,
    enStock: true,
    nude: true
  },
  {
    id: 'p4',
    nom: 'Palette Ombre Terre',
    description: '9 teintes nudes et terrestres pour un regard profond.',
    prix: 35,
    categorie: 'maquillage',
    image: 'https://images.unsplash.com/photo-1634128395878-3774b7c84c78?w=600&q=80',
    note: 4.6,
    avis: 67,
    enStock: true,
    nude: true
  },
  {
    id: 'p5',
    nom: 'Huile Capillaire Dorée',
    description: 'Nutrition intense aux huiles d\'argan et de jojoba.',
    prix: 31,
    categorie: 'cheveux',
    image: 'https://images.unsplash.com/photo-1620914813603-c2b19ab964c6?w=600&q=80',
    note: 4.8,
    avis: 156,
    enStock: true,
    nude: false
  },
  {
    id: 'p6',
    nom: 'Gel Douche Nuage',
    description: 'Nettoyage doux au parfum de fleur d\'oranger.',
    prix: 18,
    categorie: 'corps',
    image: 'https://images.unsplash.com/photo-1604157840819-7e77aec5b277?w=600&q=80',
    note: 4.5,
    avis: 93,
    enStock: true,
    nude: true
  },
  {
    id: 'p7',
    nom: 'Eau de Parfum Nude',
    description: 'Fragrance boisée et poudrée, signature minimaliste.',
    prix: 65,
    categorie: 'parfum',
    image: 'https://images.unsplash.com/photo-1599921508087-f95735e7edf9?w=600&q=80',
    note: 4.9,
    avis: 74,
    enStock: true,
    nude: true
  },
  {
    id: 'p8',
    nom: 'Masque Visage Argile',
    description: 'Purifie et apaise les peaux sensibles.',
    prix: 24,
    categorie: 'soin',
    image: 'https://images.unsplash.com/photo-1625963642763-5c63e660024c?w=600&q=80',
    note: 4.7,
    avis: 112,
    enStock: true,
    nouveau: true
  },
  {
    id: 'p9',
    nom: 'Poudre Libre Nude',
    description: 'Finition mate et légère pour un teint unifié.',
    prix: 29,
    categorie: 'maquillage',
    image: 'https://images.unsplash.com/photo-1620997780582-2eb77c7ab1a6?w=600&q=80',
    note: 4.6,
    avis: 58,
    enStock: true,
    nude: true
  },
  {
    id: 'p10',
    nom: 'Lait Corps Douceur',
    description: 'Hydratation 24h au lait d\'amande douce.',
    prix: 26,
    categorie: 'corps',
    image: 'https://images.unsplash.com/photo-1617731757008-4302d8a6636a?w=600&q=80',
    note: 4.7,
    avis: 143,
    enStock: true,
    nude: true
  },
  {
    id: 'p11',
    nom: 'Shampoing Doux',
    description: 'Nettoyage respectueux du cuir chevelu sensible.',
    prix: 20,
    categorie: 'cheveux',
    image: 'https://images.unsplash.com/photo-1556228453-0d762562a671?w=600&q=80',
    note: 4.5,
    avis: 88,
    enStock: true
  },
  {
    id: 'p12',
    nom: 'Vernis à Ongles Nude',
    description: 'Teinte rose pailletée, tenue 7 jours.',
    prix: 15,
    categorie: 'maquillage',
    image: 'https://images.unsplash.com/photo-1606942559391-06243ed9ae45?w=600&q=80',
    note: 4.6,
    avis: 132,
    enStock: true,
    nude: true
  }
]);

const categories = ref([
  { cle: 'soin', label: 'Soin du visage' },
  { cle: 'maquillage', label: 'Maquillage' },
  { cle: 'parfum', label: 'Parfum' },
  { cle: 'cheveux', label: 'Cheveux' },
  { cle: 'corps', label: 'Corps' }
]);

const recherche = ref('');
const categorieSelectionnee = ref<string | undefined>(undefined);
const tri = ref<'aucun' | 'prix-croissant' | 'prix-decroissant'>('aucun');

const produitsFiltres = computed(() => {
  return produits.value
    .filter(p => p.nom.toLowerCase().includes(recherche.value.toLowerCase()))
    .filter(p => categorieSelectionnee.value ? p.categorie === categorieSelectionnee.value : true)
    .sort((a, b) => {
      if (tri.value === 'prix-croissant') return a.prix - b.prix;
      if (tri.value === 'prix-decroissant') return b.prix - a.prix;
      return 0;
    });
});

function obtenirProduit(id: string): Produit | undefined {
  return produits.value.find(p => p.id === id);
}

export function useProduits() {
  return {
    produits,
    categories,
    recherche,
    categorieSelectionnee,
    tri,
    produitsFiltres,
    obtenirProduit,
  };
}