import '@ionic/vue';

declare module '@ionic/vue' {
  interface IonTextarea {
    value: string;
  }
}