import { ref, computed } from 'vue';
import { Preferences } from '@capacitor/preferences';
import type { ArticlePanier, Produit } from '@/types';

const CLE_PANIER = 'beautyshop_panier';

const articles = ref<ArticlePanier[]>([]);

async function chargerPanier(): Promise<void> {
  const { value } = await Preferences.get({ key: CLE_PANIER });
  if (value) {
    try {
      articles.value = JSON.parse(value);
    } catch {
      articles.value = [];
    }
  }
}

async function sauvegarderPanier(): Promise<void> {
  await Preferences.set({ key: CLE_PANIER, value: JSON.stringify(articles.value) });
}

async function ajouter(produit: Produit): Promise<void> {
  const existant = articles.value.find(a => a.id === produit.id);
  if (existant) {
    existant.quantite += 1;
  } else {
    articles.value.push({ ...produit, quantite: 1 });
  }
  await sauvegarderPanier();
}

async function retirer(id: string): Promise<void> {
  articles.value = articles.value.filter(a => a.id !== id);
  await sauvegarderPanier();
}

async function definirQuantite(id: string, quantite: number): Promise<void> {
  const article = articles.value.find(a => a.id === id);
  if (article) {
    if (quantite <= 0) {
      await retirer(id);
    } else {
      article.quantite = quantite;
      await sauvegarderPanier();
    }
  }
}

async function vider(): Promise<void> {
  articles.value = [];
  await sauvegarderPanier();
}

const nombreArticles = computed(() => articles.value.reduce((s, a) => s + a.quantite, 0));
const total = computed(() => articles.value.reduce((s, a) => s + a.prix * a.quantite, 0));

export function usePanier() {
  return {
    items: articles,
    articles,
    add: ajouter,
    remove: retirer,
    setQuantity: definirQuantite,
    clear: vider,
    chargerPanier,
    count: nombreArticles,
    total,
    nombreArticles,
  };
}