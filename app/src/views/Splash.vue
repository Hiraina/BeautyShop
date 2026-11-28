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

const router = useRouter();

onMounted(() => {
  setTimeout(() => {
    router.replace('/connexion');
  }, 1800);
});
</script>

<style scoped>
.splash-page {
  background: var(--background);
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.splash-content {
  text-align: center;
}
.logo-circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--surface);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  box-shadow: var(--shadow);
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--primary);
}
.brand {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text);
  letter-spacing: -0.5px;
  margin: 0 0 6px 0;
}
.tagline {
  color: var(--text-light);
  font-size: 0.95rem;
  margin: 0 0 30px 0;
}
.spinner {
  --color: var(--primary);
  --width: 36px;
  --height: 36px;
}
</style>