<template>
  <ion-page class="splash-page">
    <div class="splash-content">
      <div class="logo-circle">
        <img src="/coton.png" class="splash-logo" alt="Logo BeautyShop" />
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

<style scoped>
.splash-page { display: grid; min-height: 100vh; place-content: center; text-align: center; }
.splash-page .logo-circle { display: grid; width: 72px; height: 72px; margin: auto auto 16px; place-items: center; border: 1px solid var(--border); border-radius: 50%; background: var(--surface); color: var(--primary); font-size: 1.5rem; }
.splash-page .splash-logo { width: 46px; height: 58px; object-fit: contain; }
.splash-page .brand { margin: 0 0 6px; }
.splash-page .tagline { color: var(--text-light); }
.splash-page .spinner { --color: var(--primary); }
</style>
