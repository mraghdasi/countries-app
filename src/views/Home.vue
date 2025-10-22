<template>
  <div class="home">
    <div class="container">
      <!-- Filters Section -->
      <div class="filters-section">
        <SearchBar ref="searchBarRef" @search="handleSearch" />
        <div class="filters-group">
          <FilterDropdown
            v-model="selectedRegion"
            :options="regionOptions"
            @update:model-value="handleRegionChange"
          />
          <SortDropdown
            :sort-by="store.filters.sortBy"
            :sort-order="store.filters.sortOrder"
            @update:sort="handleSortChange"
          />
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="store.loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading countries...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="store.error" class="error-state">
        <p>{{ store.error }}</p>
        <button @click="store.fetchCountries()" class="retry-button shadow">Retry</button>
      </div>

      <!-- Countries Grid -->
      <div v-else-if="store.filteredCountries.length > 0" class="countries-grid">
        <CountryCard
          v-for="country in paginatedCountries"
          :key="country.cca3"
          :country="country"
        />
      </div>

      <!-- No Results -->
      <div v-else class="no-results">
        <p>No countries found matching your criteria.</p>
      </div>

      <!-- Loading More Indicator -->
      <div v-if="hasMore && !store.loading" class="loading-more">
        <div v-if="scrollLoading" class="spinner-small"></div>
        <p v-if="scrollLoading" class="loading-text">Loading more...</p>
      </div>

      <!-- Scroll Observer Target -->
      <div ref="observerTarget" class="scroll-observer"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCountriesStore } from '../stores/countries';
import { useInfiniteScroll } from '../composables/useInfiniteScroll';
import SearchBar from '../components/SearchBar.vue';
import FilterDropdown from '../components/FilterDropdown.vue';
import SortDropdown from '../components/SortDropdown.vue';
import CountryCard from '../components/CountryCard.vue';
import { REGIONS } from '../types/country';

const store = useCountriesStore();
const route = useRoute();
const router = useRouter();

const searchBarRef = ref<InstanceType<typeof SearchBar> | null>(null);
const selectedRegion = ref('');
const itemsPerPage = 12;
const currentPage = ref(1);
const scrollLoading = ref(false);

const regionOptions = [
  { label: 'All Regions', value: '' },
  ...REGIONS.map((region) => ({ label: region, value: region })),
];

// Pagination
const paginatedCountries = computed(() => {
  return store.filteredCountries.slice(0, currentPage.value * itemsPerPage);
});

const hasMore = computed(() => {
  return paginatedCountries.value.length < store.filteredCountries.length;
});

const loadMore = () => {
  if (!hasMore.value || store.loading) return;

  scrollLoading.value = true;

  setTimeout(() => {
    currentPage.value++;
    scrollLoading.value = false;
  }, 300);
};

// Infinite scroll
const { observerTarget } = useInfiniteScroll(loadMore, { threshold: 500 });

// Sync URL query params with filters
const syncFiltersFromURL = () => {
  const query = route.query;

  if (query.search && typeof query.search === 'string') {
    store.updateFilters({ search: query.search });
    if (searchBarRef.value) {
      searchBarRef.value.searchQuery = query.search;
    }
  }

  if (query.region && typeof query.region === 'string') {
    store.updateFilters({ region: query.region });
    selectedRegion.value = query.region;
  }

  if (query.sortBy && typeof query.sortBy === 'string') {
    store.updateFilters({ sortBy: query.sortBy as '' | 'name' | 'population' });
  }

  if (query.sortOrder && typeof query.sortOrder === 'string') {
    store.updateFilters({ sortOrder: query.sortOrder as 'asc' | 'desc' });
  }
};

const updateURL = () => {
  const query: Record<string, string> = {};

  if (store.filters.search) {
    query.search = store.filters.search;
  }

  if (store.filters.region) {
    query.region = store.filters.region;
  }

  if (store.filters.sortBy) {
    query.sortBy = store.filters.sortBy;
    query.sortOrder = store.filters.sortOrder;
  }

  router.replace({ query });
};

const handleSearch = (query: string) => {
  store.updateFilters({ search: query });
  currentPage.value = 1;
  updateURL();
};

const handleRegionChange = (region: string) => {
  store.updateFilters({ region });
  currentPage.value = 1;
  updateURL();
};

const handleSortChange = (sortBy: string, sortOrder: 'asc' | 'desc') => {
  store.updateFilters({ sortBy: sortBy as '' | 'name' | 'population', sortOrder });
  currentPage.value = 1;
  updateURL();
};

// Watch for filter changes to reset pagination
watch(
  () => store.filteredCountries.length,
  () => {
    currentPage.value = 1;
  }
);

onMounted(async () => {
  syncFiltersFromURL();
  await store.fetchCountries();
});
</script>

<style scoped>
.home {
  min-height: calc(100vh - 80px);
  padding: var(--spacing-lg) 0;
}

.filters-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

@media (min-width: 768px) {
  .filters-section {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.filters-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  width: 100%;
}

@media (min-width: 768px) {
  .filters-group {
    flex-direction: row;
    width: auto;
  }
}

.countries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(264px, 1fr));
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
}

@media (min-width: 1024px) {
  .countries-grid {
    gap: calc(var(--spacing-xl) + var(--spacing-md));
  }
}

.loading-state,
.error-state,
.no-results {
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

.retry-button,
.load-more-button {
  background-color: var(--color-surface);
  color: var(--color-text);
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-sm);
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-normal);
}

.retry-button:hover,
.load-more-button:hover {
  box-shadow: 0 4px 12px var(--color-shadow-hover);
  transform: translateY(-2px);
}

.load-more-container {
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-xl);
}

.loading-more {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-lg) 0;
  min-height: 80px;
}

.spinner-small {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-background);
  border-top-color: var(--color-text);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loading-text {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.scroll-observer {
  height: 1px;
  visibility: hidden;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
