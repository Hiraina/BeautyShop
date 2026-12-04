import { ref } from 'vue';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';
import { lire, ecrire } from '@/services/stockage';

const CLE_NOTIFICATIONS = 'beautyshop_notifications_actives';

const notificationsActives = ref(true);
const permissionAccordee = ref(false);
let initialise = false;

async function chargerEtat(): Promise<void> {
  if (initialise) return;
  initialise = true;
  notificationsActives.value = await lire<boolean>(CLE_NOTIFICATIONS, true, (x): x is boolean => typeof x === 'boolean');
  if (Capacitor.isNativePlatform()) {
    const etat = await LocalNotifications.checkPermissions();
    permissionAccordee.value = etat.display === 'granted';
  } else {
    permissionAccordee.value = true;
  }
}

async function demanderPermission(): Promise<boolean> {
  if (!Capacitor.isNativePlatform()) return true;
  const etat = await LocalNotifications.requestPermissions();
  permissionAccordee.value = etat.display === 'granted';
  return permissionAccordee.value;
}

async function activerNotifications(actif: boolean): Promise<void> {
  notificationsActives.value = actif;
  await ecrire(CLE_NOTIFICATIONS, actif);
  if (actif) await demanderPermission();
}

interface OptionsNotification {
  titre: string;
  corps: string;
  delaiSecondes?: number;
  identifiant?: number;
}

async function planifierNotification(options: OptionsNotification): Promise<void> {
  await chargerEtat();
  if (!notificationsActives.value) return;
  if (!permissionAccordee.value) {
    const accorde = await demanderPermission();
    if (!accorde) return;
  }
  if (!Capacitor.isNativePlatform()) {
    // Sur le web, on utilise l'API Notifications du navigateur si disponible.
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(options.titre, { body: options.corps });
    }
    return;
  }
  await LocalNotifications.schedule({
    notifications: [
      {
        id: options.identifiant ?? Math.floor(Math.random() * 2_147_483_000) + 1,
        title: options.titre,
        body: options.corps,
        schedule: { at: new Date(Date.now() + (options.delaiSecondes ?? 0) * 1000) },
      },
    ],
  });
}

async function annulerNotification(identifiant: number): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  await LocalNotifications.cancel({ notifications: [{ id: identifiant }] });
}

export function useNotifications() {
  return {
    notificationsActives,
    permissionAccordee,
    chargerEtat,
    demanderPermission,
    activerNotifications,
    planifierNotification,
    annulerNotification,
  };
}