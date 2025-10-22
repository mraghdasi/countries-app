<template>
  <div class="search-bar shadow">
    <svg
      class="search-icon"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
    <input
      v-model="searchQuery"
      type="text"
      placeholder="Search for a country..."
      class="search-input"
      @input="handleSearch"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const searchQuery = ref('');

const emit = defineEmits<{
  search: [query: string];
}>();

const handleSearch = () => {
  emit('search', searchQuery.value);
};

defineExpose({
  searchQuery,
});
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  background-color: var(--color-surface);
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-sm);
  transition: all var(--transition-normal);
  width: 100%;
  max-width: 480px;
}

.search-bar:focus-within {
  box-shadow: 0 4px 12px var(--color-shadow-hover);
}

.search-icon {
  width: 1.125rem;
  height: 1.125rem;
  color: var(--color-input);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 0.875rem;
}

.search-input::placeholder {
  color: var(--color-input);
}
</style>
