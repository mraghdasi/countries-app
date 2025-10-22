<template>
  <article ref="targetRef" class="country-card shadow shadow-hover">
    <router-link :to="`/country/${country.cca3}`" class="card-link">
      <div class="flag-container">
        <img
          v-if="imageLoaded"
          :src="country.flags.svg"
          :alt="`Flag of ${country.name.common}`"
          class="flag"
          loading="lazy"
          @load="onImageLoad"
        />
        <div v-else class="flag skeleton"></div>
      </div>
      <div class="card-content">
        <h2 class="country-name">{{ country.name.common }}</h2>
        <div class="country-info">
          <p class="info-item">
            <span class="info-label">Population:</span>
            <span class="info-value">{{ formatNumber(country.population) }}</span>
          </p>
          <p class="info-item">
            <span class="info-label">Region:</span>
            <span class="info-value">{{ country.region }}</span>
          </p>
          <p class="info-item">
            <span class="info-label">Capital:</span>
            <span class="info-value">{{ country.capital?.[0] || 'N/A' }}</span>
          </p>
        </div>
      </div>
    </router-link>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Country } from '../types/country';
import { useLazyLoad } from '../composables/useLazyLoad';

interface Props {
  country: Country;
}

defineProps<Props>();

const imageLoaded = ref(false);
const { targetRef } = useLazyLoad(() => {
  imageLoaded.value = true;
});

const onImageLoad = () => {
  imageLoaded.value = true;
};

const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};
</script>

<style scoped>
.country-card {
  background-color: var(--color-surface);
  border-radius: var(--radius-sm);
  overflow: hidden;
  transition: all var(--transition-normal);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
}

.flag-container {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: var(--color-background);
}

.flag {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-content {
  padding: var(--spacing-md) var(--spacing-md) var(--spacing-xl);
  flex: 1;
  display: flex;
  flex-direction: column;
}

.country-name {
  font-size: 1.125rem;
  font-weight: var(--font-weight-extrabold);
  margin-bottom: var(--spacing-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.country-info {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.info-item {
  font-size: 0.875rem;
  line-height: 1.6;
}

.info-label {
  font-weight: var(--font-weight-semibold);
}

.info-value {
  font-weight: var(--font-weight-light);
}
</style>
