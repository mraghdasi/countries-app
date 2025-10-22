<template>
  <div class="country-detail">
    <div class="container">
      <!-- Back Button -->
      <button @click="goBack" class="back-button shadow">
        <svg
          class="back-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        <span>Back</span>
      </button>

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading country details...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="error-state">
        <p>{{ error }}</p>
        <button @click="fetchCountryData" class="retry-button shadow">Retry</button>
      </div>

      <!-- Country Details -->
      <div v-else-if="country" class="detail-content">
        <div class="flag-section">
          <img :src="country.flags.svg" :alt="`Flag of ${country.name.common}`" class="flag" />
        </div>

        <div class="info-section">
          <h1 class="country-name">{{ country.name.common }}</h1>

          <div class="info-grid">
            <div class="info-column">
              <p class="info-item">
                <span class="info-label">Native Name:</span>
                <span class="info-value">{{ getNativeName() }}</span>
              </p>
              <p class="info-item">
                <span class="info-label">Population:</span>
                <span class="info-value">{{ formatNumber(country.population) }}</span>
              </p>
              <p class="info-item">
                <span class="info-label">Region:</span>
                <span class="info-value">{{ country.region }}</span>
              </p>
              <p class="info-item">
                <span class="info-label">Sub Region:</span>
                <span class="info-value">{{ country.subregion || 'N/A' }}</span>
              </p>
              <p class="info-item">
                <span class="info-label">Capital:</span>
                <span class="info-value">{{ country.capital?.[0] || 'N/A' }}</span>
              </p>
            </div>

            <div class="info-column">
              <p class="info-item">
                <span class="info-label">Top Level Domain:</span>
                <span class="info-value">{{ country.tld?.join(', ') || 'N/A' }}</span>
              </p>
              <p class="info-item">
                <span class="info-label">Currencies:</span>
                <span class="info-value">{{ getCurrencies() }}</span>
              </p>
              <p class="info-item">
                <span class="info-label">Languages:</span>
                <span class="info-value">{{ getLanguages() }}</span>
              </p>
            </div>
          </div>

          <!-- Border Countries -->
          <div v-if="country.borders && country.borders.length > 0" class="border-section">
            <p class="border-label">Border Countries:</p>
            <div class="border-tags">
              <router-link
                v-for="borderCode in country.borders"
                :key="borderCode"
                :to="`/country/${borderCode}`"
                class="border-tag shadow"
              >
                {{ getBorderCountryName(borderCode) }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import type { Country } from '../types/country';
import { CountriesAPI } from '../services/api';

interface Props {
  code: string;
}

const props = defineProps<Props>();
const router = useRouter();
const route = useRoute();

const country = ref<Country | null>(null);
const borderCountries = ref<Country[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

const fetchCountryData = async () => {
  loading.value = true;
  error.value = null;

  try {
    const data = await CountriesAPI.getCountryByCode(props.code);
    country.value = data;

    // Fetch border countries
    if (data.borders && data.borders.length > 0) {
      try {
        borderCountries.value = await CountriesAPI.getCountriesByCodes(data.borders);
      } catch (e) {
        console.error('Error fetching border countries:', e);
      }
    } else {
      borderCountries.value = [];
    }
  } catch (e) {
    error.value = 'Failed to fetch country details';
    console.error(e);
  } finally {
    loading.value = false;
  }
};

const goBack = () => {
  router.back();
};

const getNativeName = (): string => {
  if (!country.value?.name.nativeName) return country.value?.name.common || 'N/A';

  const nativeNames = Object.values(country.value.name.nativeName);
  return nativeNames[0]?.common || country.value.name.common;
};

const getCurrencies = (): string => {
  if (!country.value?.currencies) return 'N/A';

  const currencies = Object.values(country.value.currencies);
  return currencies.map((c) => c.name).join(', ');
};

const getLanguages = (): string => {
  if (!country.value?.languages) return 'N/A';

  return Object.values(country.value.languages).join(', ');
};

const getBorderCountryName = (code: string): string => {
  const borderCountry = borderCountries.value.find((c) => c.cca3 === code);
  return borderCountry?.name.common || code;
};

const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

watch(
  () => route.params.code,
  (newCode) => {
    if (newCode && typeof newCode === 'string') {
      fetchCountryData();
    }
  }
);

onMounted(() => {
  fetchCountryData();
});
</script>

<style scoped>
.country-detail {
  min-height: calc(100vh - 80px);
  padding: var(--spacing-lg) 0;
}

.back-button {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  background-color: var(--color-surface);
  color: var(--color-text);
  padding: var(--spacing-xs) var(--spacing-lg);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  font-weight: var(--font-weight-light);
  margin-bottom: var(--spacing-xl);
  transition: all var(--transition-normal);
}

.back-button:hover {
  box-shadow: 0 4px 12px var(--color-shadow-hover);
  transform: translateY(-2px);
}

.back-icon {
  width: 1.125rem;
  height: 1.125rem;
}

.detail-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-xl);
  margin-top: var(--spacing-xl);
}

@media (min-width: 1024px) {
  .detail-content {
    grid-template-columns: 1fr 1fr;
    gap: calc(var(--spacing-xl) * 2);
    align-items: center;
  }
}

.flag-section {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 16px var(--color-shadow);
}

@media (min-width: 1024px) {
  .flag-section {
    aspect-ratio: auto;
    max-height: 400px;
  }
}

.flag {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.country-name {
  font-size: 1.5rem;
  font-weight: var(--font-weight-extrabold);
  margin-bottom: var(--spacing-sm);
}

@media (min-width: 768px) {
  .country-name {
    font-size: 2rem;
  }
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
}

@media (min-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-xl);
  }
}

.info-column {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.info-item {
  font-size: 0.875rem;
  line-height: 2;
}

@media (min-width: 768px) {
  .info-item {
    font-size: 1rem;
  }
}

.info-label {
  font-weight: var(--font-weight-semibold);
}

.info-value {
  font-weight: var(--font-weight-light);
}

.border-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
}

@media (min-width: 768px) {
  .border-section {
    flex-direction: row;
    align-items: flex-start;
  }
}

.border-label {
  font-weight: var(--font-weight-semibold);
  font-size: 0.875rem;
  flex-shrink: 0;
}

@media (min-width: 768px) {
  .border-label {
    font-size: 1rem;
    padding-top: var(--spacing-xs);
  }
}

.border-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}

.border-tag {
  background-color: var(--color-surface);
  color: var(--color-text);
  padding: var(--spacing-xs) var(--spacing-md);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: var(--font-weight-light);
  transition: all var(--transition-fast);
}

@media (min-width: 768px) {
  .border-tag {
    font-size: 0.875rem;
  }
}

.border-tag:hover {
  box-shadow: 0 4px 12px var(--color-shadow-hover);
  transform: translateY(-2px);
}

.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  min-height: 400px;
  text-align: center;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid var(--color-background);
  border-top-color: var(--color-text);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.retry-button {
  background-color: var(--color-surface);
  color: var(--color-text);
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-sm);
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-normal);
}

.retry-button:hover {
  box-shadow: 0 4px 12px var(--color-shadow-hover);
  transform: translateY(-2px);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
