<template>
  <ion-page class="splash-page">
    <div class="splash-content">
      <div class="logo-circle">
        <div class="logo-mark">B</div>
      </div>
      <h1 class="brand">BeautyShop</h1>
      <p class="tagline">Cosmétiques naturels &ndash; thème nude</p>
    </div>
    <ion-spinner name="crescent" class="spinner"></ion-spinner>
  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';
import { IonPage, IonSpinner } from '@ionic/vue';

const router = useRouter();

onMounted(() => {
  setTimeout(() => {
    router.replace('/connexion');
  }, 1800);
});
</script>
