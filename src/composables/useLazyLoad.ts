import { ref, onMounted, onUnmounted } from 'vue';

export function useLazyLoad(callback: () => void, options = { threshold: 0.1 }) {
  const targetRef = ref<HTMLElement | null>(null);
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (!targetRef.value) return;

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback();
          observer?.unobserve(entry.target);
        }
      });
    }, options);

    observer.observe(targetRef.value);
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
  });

  return {
    targetRef,
  };
}
