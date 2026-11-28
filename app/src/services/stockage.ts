import { Preferences } from '@capacitor/preferences';
import type { Utilisateur } from '@/types';

export async function lire<T>(cle: string, defaut: T, valide: (x: unknown) => x is T): Promise<T> {
  const { value } = await Preferences.get({ key: cle });
  if (value === null) return defaut;
  try {
    const donnees: unknown = JSON.parse(value);
    return valide(donnees) ? donnees : defaut;
  } catch {
    return defaut;
  }
}

export async function ecrire<T>(cle: string, valeur: T): Promise<void> {
  await Preferences.set({ key: cle, value: JSON.stringify(valeur) });
}

export async function supprimer(cle: string): Promise<void> {
  await Preferences.remove({ key: cle });
}

const CLE_UTILISATEUR = 'beautyshop_utilisateur';
const CLE_JETON = 'beautyshop_jeton';
const CLE_COMPTES = 'beautyshop_comptes';

interface CompteLocal {
  utilisateur: Utilisateur;
  sel: string;
  empreinteMotDePasse: string;
}

function estCompteLocal(x: unknown): x is CompteLocal {
  if (x === null || typeof x !== 'object') return false;
  const compte = x as Record<string, unknown>;
  const utilisateur = compte.utilisateur;
  if (utilisateur === null || typeof utilisateur !== 'object') return false;
  const donneesUtilisateur = utilisateur as Record<string, unknown>;
  return typeof donneesUtilisateur.uid === 'string'
    && typeof donneesUtilisateur.email === 'string'
    && typeof donneesUtilisateur.nom === 'string'
    && typeof compte.sel === 'string'
    && typeof compte.empreinteMotDePasse === 'string';
}

async function lireComptes(): Promise<CompteLocal[]> {
  return lire<CompteLocal[]>(CLE_COMPTES, [], (x): x is CompteLocal[] =>
    Array.isArray(x) && x.every(estCompteLocal),
  );
}

async function calculerEmpreinte(motDePasse: string, selHex: string): Promise<string> {
  const sel = new Uint8Array(selHex.match(/.{2}/g)!.map(octet => Number.parseInt(octet, 16)));
  const cle = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(motDePasse),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: sel, iterations: 120_000, hash: 'SHA-256' },
    cle,
    256,
  );
  return Array.from(new Uint8Array(bits), octet => octet.toString(16).padStart(2, '0')).join('');
}

export async function creerCompteLocal(
  prenom: string,
  nom: string,
  email: string,
  motDePasse: string,
): Promise<Utilisateur> {
  const comptes = await lireComptes();
  const emailNormalise = email.trim().toLowerCase();
  if (comptes.some(compte => compte.utilisateur.email.toLowerCase() === emailNormalise)) {
    throw new Error('EMAIL_DEJA_UTILISE');
  }

  const sel = Array.from(crypto.getRandomValues(new Uint8Array(16)), octet =>
    octet.toString(16).padStart(2, '0'),
  ).join('');
  const utilisateur: Utilisateur = {
    uid: crypto.randomUUID(),
    email: email.trim(),
    nom: [prenom.trim(), nom.trim()].filter(Boolean).join(' '),
  };
  comptes.push({
    utilisateur,
    sel,
    empreinteMotDePasse: await calculerEmpreinte(motDePasse, sel),
  });
  await ecrire(CLE_COMPTES, comptes);
  return utilisateur;
}

export async function verifierCompteLocal(email: string, motDePasse: string): Promise<Utilisateur | null> {
  const comptes = await lireComptes();
  const compte = comptes.find(
    element => element.utilisateur.email.toLowerCase() === email.trim().toLowerCase(),
  );
  if (!compte) return null;

  const empreinte = await calculerEmpreinte(motDePasse, compte.sel);
  return empreinte === compte.empreinteMotDePasse ? compte.utilisateur : null;
}

export async function compteLocalExiste(uid: string): Promise<boolean> {
  const comptes = await lireComptes();
  return comptes.some(compte => compte.utilisateur.uid === uid);
}

export async function sauvegarderSession(utilisateur: Utilisateur, jeton: string): Promise<void> {
  await Promise.all([
    ecrire(CLE_UTILISATEUR, utilisateur),
    ecrire(CLE_JETON, jeton),
  ]);
}

export async function chargerSession(): Promise<{ utilisateur: Utilisateur | null; jeton: string | null }> {
  const [utilisateur, jeton] = await Promise.all([
    lire<Utilisateur | null>(CLE_UTILISATEUR, null, (x): x is Utilisateur => x !== null && typeof x === 'object' && 'uid' in x),
    lire<string | null>(CLE_JETON, null, (x): x is string => typeof x === 'string'),
  ]);
  return { utilisateur, jeton };
}

export async function effacerSession(): Promise<void> {
  await Promise.all([
    supprimer(CLE_UTILISATEUR),
    supprimer(CLE_JETON),
  ]);
}
