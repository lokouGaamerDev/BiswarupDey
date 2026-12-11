// Profile image intentionally remains stationary.

// Scroll progress indicator:
// Tracks the glass card's internal scroll when it overflows, otherwise page scroll.
(() => {
  const card = document.querySelector(".card");
  const indicator = document.querySelector(".scroll-indicator");
  if (!card || !indicator) return;

  const fill = indicator.querySelector(".scroll-indicator-fill");
  const marker = indicator.querySelector(".scroll-indicator-marker");
  const value = indicator.querySelector(".scroll-indicator-value");
  if (!fill || !marker || !value) return;

  const updateProgress = () => {
    const cardHasInternalScroll = card.scrollHeight > card.clientHeight + 2;
    let progress = 0;

    if (cardHasInternalScroll) {
      const range = card.scrollHeight - card.clientHeight;
      progress = range > 0 ? card.scrollTop / range : 0;
    } else {
      const scrollingElement = document.scrollingElement || document.documentElement;
      const range = scrollingElement.scrollHeight - window.innerHeight;
      progress = range > 0 ? window.scrollY / range : 0;
    }

    progress = Math.min(1, Math.max(0, progress));
    const percent = Math.round(progress * 100);
    fill.style.height = percent + "%";
    marker.style.top = percent + "%";
    value.textContent = String(percent).padStart(2, "0") + "%";
  };

  card.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateProgress);
    observer.observe(card);
    observer.observe(document.body);
  }

  updateProgress();
})();
