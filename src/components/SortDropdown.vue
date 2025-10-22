<template>
  <div class="sort-dropdown">
    <button
      class="sort-button shadow"
      @click="isOpen = !isOpen"
      @blur="handleBlur"
      aria-haspopup="true"
      :aria-expanded="isOpen"
    >
      <svg
        class="sort-icon"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
        />
      </svg>
      <span>{{ selectedLabel }}</span>
      <svg
        class="chevron"
        :class="{ 'chevron-open': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    <Transition name="dropdown">
      <ul v-if="isOpen" class="dropdown-menu shadow" role="menu">
        <li
          v-for="option in sortOptions"
          :key="option.value"
          class="dropdown-item"
          :class="{ active: isSortActive(option) }"
          role="menuitem"
          @mousedown="selectOption(option)"
        >
          {{ option.label }}
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface SortOption {
  label: string;
  value: string;
  order: 'asc' | 'desc';
}

interface Props {
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'update:sort': [sortBy: string, sortOrder: 'asc' | 'desc'];
}>();

const isOpen = ref(false);

const sortOptions: SortOption[] = [
  { label: 'Name (A-Z)', value: 'name', order: 'asc' },
  { label: 'Name (Z-A)', value: 'name', order: 'desc' },
  { label: 'Population (Low to High)', value: 'population', order: 'asc' },
  { label: 'Population (High to Low)', value: 'population', order: 'desc' },
  { label: 'No Sorting', value: '', order: 'asc' },
];

const selectedLabel = computed(() => {
  const selected = sortOptions.find(
    (opt) => opt.value === props.sortBy && opt.order === props.sortOrder
  );
  return selected ? selected.label : 'Sort By';
});

const isSortActive = (option: SortOption): boolean => {
  return option.value === props.sortBy && option.order === props.sortOrder;
};

const selectOption = (option: SortOption) => {
  emit('update:sort', option.value, option.order);
  isOpen.value = false;
};

const handleBlur = () => {
  setTimeout(() => {
    isOpen.value = false;
  }, 200);
};
</script>

<style scoped>
.sort-dropdown {
  position: relative;
  width: 100%;
  max-width: 250px;
}

.sort-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xs);
  background-color: var(--color-surface);
  color: var(--color-text);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  width: 100%;
  transition: all var(--transition-normal);
}

.sort-button:hover {
  box-shadow: 0 4px 12px var(--color-shadow-hover);
}

.sort-icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

.chevron {
  width: 1rem;
  height: 1rem;
  transition: transform var(--transition-fast);
  flex-shrink: 0;
}

.chevron-open {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.25rem);
  left: 0;
  width: 100%;
  background-color: var(--color-surface);
  border-radius: var(--radius-sm);
  overflow: hidden;
  z-index: 10;
}

.dropdown-item {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: 0.875rem;
  cursor: pointer;
  transition: background-color var(--transition-fast);
  list-style: none;
}

.dropdown-item:hover {
  background-color: var(--color-background);
}

.dropdown-item.active {
  background-color: var(--color-background);
  font-weight: var(--font-weight-semibold);
}

/* Dropdown Transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all var(--transition-fast);
  transform-origin: top;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: scaleY(0.8);
}
</style>
