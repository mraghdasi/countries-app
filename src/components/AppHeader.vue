<template>
  <header class="header">
    <div class="container header-content">
      <h1 class="header-title">Where in the world?</h1>
      <button class="theme-toggle" @click="toggleDark" aria-label="Toggle dark mode">
        <svg
          class="icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            v-if="!isDark"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
        <span>Dark Mode</span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useDarkMode } from '../composables/useDarkMode';

const { isDark, toggleDark } = useDarkMode();
</script>

<style scoped>
.header {
  background-color: var(--color-surface);
  box-shadow: 0 2px 4px var(--color-shadow);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: background-color var(--transition-normal), box-shadow var(--transition-normal);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--spacing-md);
  padding-bottom: var(--spacing-md);
  gap: var(--spacing-md);
}

.header-title {
  font-size: 0.875rem;
  font-weight: var(--font-weight-extrabold);
}

@media (min-width: 768px) {
  .header-title {
    font-size: 1.5rem;
  }
}

.theme-toggle {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  background-color: transparent;
  color: var(--color-text);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
  font-weight: var(--font-weight-semibold);
  font-size: 0.75rem;
}

@media (min-width: 768px) {
  .theme-toggle {
    font-size: 1rem;
  }
}

.theme-toggle:hover {
  background-color: var(--color-background);
}

.icon {
  width: 1rem;
  height: 1rem;
}

@media (min-width: 768px) {
  .icon {
    width: 1.25rem;
    height: 1.25rem;
  }
}
</style>
