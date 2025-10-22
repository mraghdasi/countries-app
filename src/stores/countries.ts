import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Country, CountryFilters } from '../types/country';
import { CountriesAPI } from '../services/api';
import Fuse from 'fuse.js';

export const useCountriesStore = defineStore('countries', () => {
  const countries = ref<Country[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const filters = ref<CountryFilters>({
    search: '',
    region: '',
    sortBy: '',
    sortOrder: 'asc',
  });

  // Fetch all countries
  const fetchCountries = async () => {
    loading.value = true;
    error.value = null;

    try {
      const data = await CountriesAPI.getAllCountries();
      countries.value = data;
    } catch (e) {
      error.value = 'Failed to fetch countries';
      console.error(e);
    } finally {
      loading.value = false;
    }
  };

  // Fuzzy search using Fuse.js for typos like "Grmany" -> "Germany"
  const fuzzySearch = (query: string, items: Country[]): Country[] => {
    if (!query) return items;

    const fuse = new Fuse(items, {
      keys: ['name.common', 'name.official', 'capital'],
      threshold: 0.4, // Allow for typos
      distance: 100,
    });

    const results = fuse.search(query);
    return results.map((result) => result.item);
  };

  // Filter countries by region
  const filterByRegion = (items: Country[], region: string): Country[] => {
    if (!region) return items;
    return items.filter((country) => country.region === region);
  };

  // Sort countries
  const sortCountries = (items: Country[], sortBy: string, sortOrder: string): Country[] => {
    if (!sortBy) return items;

    const sorted = [...items].sort((a, b) => {
      let comparison = 0;

      if (sortBy === 'name') {
        comparison = a.name.common.localeCompare(b.name.common);
      } else if (sortBy === 'population') {
        comparison = a.population - b.population;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return sorted;
  };

  // Computed filtered countries
  const filteredCountries = computed(() => {
    let result = [...countries.value];

    // Apply region filter
    result = filterByRegion(result, filters.value.region);

    // Apply search with fuzzy matching
    result = fuzzySearch(filters.value.search, result);

    // Apply sorting
    result = sortCountries(result, filters.value.sortBy, filters.value.sortOrder);

    return result;
  });

  // Update filters
  const updateFilters = (newFilters: Partial<CountryFilters>) => {
    filters.value = { ...filters.value, ...newFilters };
  };

  // Reset filters
  const resetFilters = () => {
    filters.value = {
      search: '',
      region: '',
      sortBy: '',
      sortOrder: 'asc',
    };
  };

  return {
    countries,
    loading,
    error,
    filters,
    filteredCountries,
    fetchCountries,
    updateFilters,
    resetFilters,
  };
});
