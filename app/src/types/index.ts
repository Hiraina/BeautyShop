export interface Utilisateur {
  uid: string;
  email: string;
  nom: string;
  avatar?: string;
}

export interface EtatAuth {
  utilisateur: Utilisateur | null;
  jeton: string | null;
  estAuthentifie: boolean;
}

export interface Produit {
  id: string;
  nom: string;
  description: string;
  prix: number;
  ancienPrix?: number;
  categorie: 'soin' | 'maquillage' | 'parfum' | 'cheveux' | 'corps';
  image: string;
  images?: string[];
  note?: number;
  avis?: number;
  enStock: boolean;
  nouveau?: boolean;
  nude?: boolean;
}

export interface ArticlePanier extends Produit {
  quantite: number;
}

export interface Commande {
  id: string;
  utilisateurId: string;
  articles: ArticlePanier[];
  total: number;
  statut: 'en_attente' | 'confirmee' | 'expediee' | 'livree' | 'annulee';
  dateCreation: string;
  adresse?: string;
}
