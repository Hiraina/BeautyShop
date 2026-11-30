<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/catalogue" color="primary"></ion-back-button>
        </ion-buttons>
        <ion-title>{{ product?.nom }}</ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" :router-link="{ name: 'panier' }" class="cart-btn">
            <ion-icon :icon="cartOutline" slot="icon-only"></ion-icon>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content fullscreen class="produit-page">
      <div v-if="!product" class="empty">Chargement...</div>
      <div v-else class="content">
        <div class="gallery">
          <div class="main-img">
            <img :src="mainImg || product.image" :alt="product.nom" class="main-product-image" />
            <span v-if="product.nouveau" class="pill new">Nouveau</span>
            <span v-if="product.note" class="rating-badge">{{ product.note }} <ion-icon :icon="star" slot="end" size="small"></ion-icon> <span class="reviews">({{ product.avis }})</span></span>
            <ion-button v-if="imagesProduit.length > 1" fill="clear" class="gallery-arrow previous" aria-label="Photo précédente" @click.stop="naviguerPhoto(-1)">
              <ion-icon :icon="chevronBack" slot="icon-only"></ion-icon>
            </ion-button>
            <ion-button v-if="imagesProduit.length > 1" fill="clear" class="gallery-arrow next" aria-label="Photo suivante" @click.stop="naviguerPhoto(1)">
              <ion-icon :icon="chevronForward" slot="icon-only"></ion-icon>
            </ion-button>
          </div>
          <div v-if="(product.images?.length ?? 0) > 1" class="thumbs">
            <button
              v-for="(img, i) in (product.images ?? [])"
              :key="i"
              type="button"
              class="thumb"
              :class="{ active: mainImg === img }"
              :aria-label="`Afficher l’image ${i + 1} de ${product.nom}`"
              @click="mainImg = img"
            >
              <img :src="img" :alt="`${product.nom} — image ${i + 1}`" class="thumb-image" />
            </button>
          </div>
        </div>
        <div class="details">
          <span class="category">{{ product.categorie }}</span>
          <h1 class="product-name">{{ product.nom }}</h1>
          <p class="description">{{ product.description }}</p>
          <div class="price-row">
            <span class="price">{{ product.prix }} €</span>
            <span v-if="product.ancienPrix" class="price-old">{{ product.ancienPrix }} €</span>
          </div>
          <div class="stock" :class="{ out: !product.enStock }">
            {{ product.enStock ? 'En stock' : 'Rupture de stock' }}
          </div>
          <div class="qty">
            <ion-button fill="outline" size="small" @click="decrease" :disabled="(cartItem?.quantite ?? 1) <= 1">−</ion-button>
            <span class="qty-val">{{ cartItem?.quantite || 1 }}</span>
            <ion-button fill="outline" size="small" @click="increase">+</ion-button>
          </div>
          <ion-button expand="block" :disabled="!product.enStock || loading" @click="addToCart">
            {{ loading ? 'Ajout...' : 'Ajouter au panier' }}
          </ion-button>
          <ion-button expand="block" fill="outline" class="fav-btn" :aria-pressed="estFavori" @click="basculerFavori">
            <ion-icon :icon="estFavori ? heart : heartOutline" slot="start"></ion-icon>
            {{ estFavori ? 'Retirer des favoris' : 'Ajouter aux favoris' }}
          </ion-button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { Preferences } from '@capacitor/preferences';
import { useRoute } from 'vue-router';
import { useProduits } from '@/composables/useProduits';
import { usePanier } from '@/composables/usePanier';
import { useAuth } from '@/composables/useAuth';
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle,
  IonContent, IonIcon, IonButton,
} from '@ionic/vue';
import { cartOutline, star, heart, heartOutline, chevronBack, chevronForward } from 'ionicons/icons';

const route = useRoute();
const { obtenirProduit } = useProduits();
const { items, add: addToCartFn, setQuantity, count: cartCount } = usePanier();
const { donneesUtilisateur } = useAuth();

const product = computed(() => obtenirProduit(route.params.id as string));
const mainImg = ref(product.value?.image);
const imagesProduit = computed(() => product.value?.images?.length ? product.value.images : product.value ? [product.value.image] : []);
const loading = ref(false);
const cartItem = computed(() => items.value.find(i => i.id === product.value?.id));
const favoris = ref<string[]>([]);
const cleFavoris = `beautyshop_favoris_${donneesUtilisateur.value?.uid ?? 'invité'}`;
const estFavori = computed(() => favoris.value.includes(product.value?.id ?? ''));

watch(product, nouveauProduit => { mainImg.value = nouveauProduit?.image; });

onMounted(async () => {
  const { value } = await Preferences.get({ key: cleFavoris });
  try {
    const ids: unknown = value ? JSON.parse(value) : [];
    favoris.value = Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    favoris.value = [];
  }
});

const basculerFavori = async () => {
  const id = product.value?.id;
  if (!id) return;
  favoris.value = estFavori.value
    ? favoris.value.filter(favori => favori !== id)
    : [...favoris.value, id];
  await Preferences.set({ key: cleFavoris, value: JSON.stringify(favoris.value) });
};

const naviguerPhoto = (direction: number) => {
  const index = imagesProduit.value.indexOf(mainImg.value ?? '');
  const prochainIndex = (Math.max(index, 0) + direction + imagesProduit.value.length) % imagesProduit.value.length;
  mainImg.value = imagesProduit.value[prochainIndex];
};

const increase = async () => {
  if (cartItem.value) await setQuantity(cartItem.value.id, (cartItem.value.quantite || 1) + 1);
};
const decrease = async () => {
  if (cartItem.value) await setQuantity(cartItem.value.id, (cartItem.value.quantite || 1) - 1);
};
const addToCart = async () => {
  loading.value = true;
  try {
    if (product.value) await addToCartFn(product.value);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.produit-page .gallery { display: flex; gap: 8px; padding: 16px; }
.produit-page .main-img { position: relative; flex: 1; min-width: 0; min-height: 280px; overflow: hidden; border-radius: 16px; background: var(--muted); }
.produit-page .main-product-image { display: block; width: 100%; height: 100%; min-height: 280px; object-fit: contain; }
.produit-page .gallery-arrow { position: absolute; top: 50%; z-index: 1; width: 36px; height: 36px; margin: 0; transform: translateY(-50%); --background: rgb(255 255 255 / 88%); --color: var(--primary-dark); --border-radius: 50%; }
.produit-page .gallery-arrow.previous { left: 8px; }
.produit-page .gallery-arrow.next { right: 8px; }
.produit-page .pill.new { position: absolute; top: 10px; left: 10px; padding: 4px 8px; border-radius: 20px; background: var(--primary); color: var(--ion-color-primary-contrast); }
.produit-page .rating-badge { position: absolute; bottom: 10px; left: 10px; padding: 5px 8px; border-radius: 10px; background: var(--surface); }
.produit-page .thumbs { display: grid; align-content: start; gap: 8px; flex: 0 0 64px; }
.produit-page .thumb { width: 56px; height: 56px; padding: 0; overflow: hidden; border: 2px solid transparent; border-radius: 8px; background: var(--muted); cursor: pointer; }
.produit-page .thumb-image { display: block; width: 100%; height: 100%; object-fit: contain; }
.produit-page .thumb.active { outline: 2px solid var(--primary); }
.produit-page .details { padding: 0 16px 32px; }
.produit-page .category, .produit-page .stock { color: var(--text-light); font-size: .82rem; }
.produit-page .product-name { margin: 6px 0; font-size: 1.4rem; }
.produit-page .description { color: var(--text-light); line-height: 1.5; }
.produit-page .qty { display: flex; align-items: center; gap: 10px; }
.produit-page .qty-val { min-width: 20px; text-align: center; }
</style>
