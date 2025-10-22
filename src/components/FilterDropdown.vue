<template>
  <div class="filter-dropdown">
    <button
      class="filter-button shadow"
      @click="isOpen = !isOpen"
      @blur="handleBlur"
      aria-haspopup="true"
      :aria-expanded="isOpen"
    >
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
          v-for="option in options"
          :key="option.value"
          class="dropdown-item"
          :class="{ active: modelValue === option.value }"
          role="menuitem"
          @mousedown="selectOption(option.value)"
        >
          {{ option.label }}
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface Option {
  label: string;
  value: string;
}

interface Props {
  options: Option[];
  modelValue: string;
  placeholder?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Filter by Region',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const isOpen = ref(false);

const selectedLabel = computed(() => {
  const selected = props.options.find((opt) => opt.value === props.modelValue);
  return selected ? selected.label : props.placeholder;
});

const selectOption = (value: string) => {
  emit('update:modelValue', value);
  isOpen.value = false;
};

const handleBlur = () => {
  setTimeout(() => {
    isOpen.value = false;
  }, 200);
};
</script>

<style scoped>
.filter-dropdown {
  position: relative;
  width: 100%;
  max-width: 200px;
}

.filter-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  background-color: var(--color-surface);
  color: var(--color-text);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  width: 100%;
  transition: all var(--transition-normal);
}

.filter-button:hover {
  box-shadow: 0 4px 12px var(--color-shadow-hover);
}

.chevron {
  width: 1rem;
  height: 1rem;
  transition: transform var(--transition-fast);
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
