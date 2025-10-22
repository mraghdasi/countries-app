import { ref, watch, onMounted } from 'vue';

const STORAGE_KEY = 'theme-mode';

export function useDarkMode() {
  const isDark = ref(false);

  const loadTheme = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      isDark.value = stored === 'dark';
    } else {
      // Check system preference
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    applyTheme();
  };

  const applyTheme = () => {
    if (isDark.value) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleDark = () => {
    isDark.value = !isDark.value;
  };

  watch(isDark, (newValue) => {
    localStorage.setItem(STORAGE_KEY, newValue ? 'dark' : 'light');
    applyTheme();
  });

  onMounted(() => {
    loadTheme();
  });

  return {
    isDark,
    toggleDark,
  };
}
