import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  updateEmail,
  updatePassword,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/services/firebase';
import type { Utilisateur } from '@/types';

function versUtilisateur(user: User, nom?: string, avatar?: string): Utilisateur {
  return {
    uid: user.uid,
    email: user.email ?? '',
    nom: nom || user.displayName || 'Cliente',
    avatar: avatar || user.photoURL || undefined,
  };
}

async function lireProfil(user: User): Promise<Utilisateur> {
  const profil = await getDoc(doc(db, 'utilisateurs', user.uid));
  return versUtilisateur(user, profil.data()?.nom, profil.data()?.avatar);
}

export async function inscrire(email: string, motDePasse: string, nom: string, avatar?: string): Promise<Utilisateur> {
  const resultat = await createUserWithEmailAndPassword(auth, email.trim(), motDePasse);
  await updateProfile(resultat.user, { displayName: nom.trim(), photoURL: avatar ?? null });
  const utilisateur = versUtilisateur(resultat.user, nom.trim(), avatar);
  await setDoc(doc(db, 'utilisateurs', resultat.user.uid), {
    uid: resultat.user.uid,
    nom: utilisateur.nom,
    email: utilisateur.email,
    avatar: utilisateur.avatar ?? null,
    dateCreation: new Date().toISOString(),
  });
  return utilisateur;
}

export async function connecterFirebase(email: string, motDePasse: string): Promise<Utilisateur> {
  const resultat = await signInWithEmailAndPassword(auth, email.trim(), motDePasse);
  return lireProfil(resultat.user);
}

export async function attendreUtilisateurFirebase(): Promise<Utilisateur | null> {
  if (auth.currentUser) return lireProfil(auth.currentUser);
  return new Promise((resolve, reject) => {
    const desabonner = onAuthStateChanged(auth, async user => {
      desabonner();
      try { resolve(user ? await lireProfil(user) : null); } catch (erreur) { reject(erreur); }
    }, reject);
  });
}

export async function modifierProfilFirebase(
  utilisateur: Utilisateur,
  changements: { nom?: string; email?: string; motDePasse?: string; avatar?: string },
): Promise<Utilisateur> {
  const user = auth.currentUser;
  if (!user || user.uid !== utilisateur.uid) throw new Error('Utilisateur non connecté.');
  if (changements.email && changements.email !== user.email) await updateEmail(user, changements.email.trim());
  if (changements.motDePasse) await updatePassword(user, changements.motDePasse);
  // On ne met à jour displayName/photoURL que pour une vraie URL distante.
  // L'avatar local (data URL) est stocké uniquement dans Firestore ci-dessous.
  const avatarEstUrlDistante = changements.avatar?.startsWith('http');
  if (changements.nom || avatarEstUrlDistante) {
    await updateProfile(user, {
      displayName: changements.nom?.trim() ?? user.displayName,
      photoURL: avatarEstUrlDistante ? changements.avatar : user.photoURL,
    });
  }
  const profil: Partial<Utilisateur> = {};
  if (changements.nom) profil.nom = changements.nom.trim();
  if (changements.email) profil.email = changements.email.trim();
  if (changements.avatar) profil.avatar = changements.avatar;
  if (Object.keys(profil).length) await setDoc(doc(db, 'utilisateurs', user.uid), profil, { merge: true });
  return lireProfil(user);
}

export async function deconnecterFirebase(): Promise<void> {
  await signOut(auth);
}

const lireFichierEnDataURL = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const lecteur = new FileReader();
    lecteur.onload = () => resolve(lecteur.result as string);
    lecteur.onerror = reject;
    lecteur.readAsDataURL(file);
  });

async function compresserImage(file: File, tailleMax = 600, qualite = 0.82): Promise<string> {
  const dataURL = await lireFichierEnDataURL(file);
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = dataURL;
  });
  const ratio = Math.min(1, tailleMax / Math.max(image.width, image.height));
  const largeur = Math.round(image.width * ratio);
  const hauteur = Math.round(image.height * ratio);
  const canvas = document.createElement('canvas');
  canvas.width = largeur;
  canvas.height = hauteur;
  const contexte = canvas.getContext('2d');
  if (!contexte) return dataURL;
  contexte.drawImage(image, 0, 0, largeur, hauteur);
  return canvas.toDataURL('image/jpeg', qualite);
}

export async function televerserAvatar(_uid: string, fichier: File): Promise<string> {
  // L'avatar est conservé en local (base64 compressé), aucun stockage distant payant.
  return compresserImage(fichier, 400, 0.8);
}
