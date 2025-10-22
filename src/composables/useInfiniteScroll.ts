import { ref, onMounted, onUnmounted } from 'vue';

export function useInfiniteScroll(callback: () => void, options = { threshold: 300 }) {
  const observerTarget = ref<HTMLElement | null>(null);
  const isLoading = ref(false);

  const handleScroll = () => {
    if (isLoading.value) return;

    const scrollableHeight = document.documentElement.scrollHeight;
    const scrolledFromTop = window.scrollY + window.innerHeight;
    const threshold = options.threshold;

    if (scrolledFromTop >= scrollableHeight - threshold) {
      isLoading.value = true;
      callback();
      setTimeout(() => {
        isLoading.value = false;
      }, 300);
    }
  };

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });

  return {
    observerTarget,
    isLoading,
  };
}
