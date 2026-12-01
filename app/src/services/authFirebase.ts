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
  if (changements.nom || changements.avatar) {
    await updateProfile(user, {
      displayName: changements.nom?.trim() ?? user.displayName,
      photoURL: changements.avatar ?? user.photoURL,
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
