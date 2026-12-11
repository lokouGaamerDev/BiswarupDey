// Profile image intentionally remains stationary.

// Scroll progress indicator:
// The rail stays attached to the visible right edge of the glass card.
// Its marker moves according to the card's actual scroll position.
(() => {
  const card = document.querySelector(".card");
  const indicator = document.querySelector(".scroll-indicator");
  if (!card || !indicator) return;

  const fill = indicator.querySelector(".scroll-indicator-fill");
  const marker = indicator.querySelector(".scroll-indicator-marker");
  const value = indicator.querySelector(".scroll-indicator-value");
  if (!fill || !marker || !value) return;

  const updateIndicator = () => {
    const cardRect = card.getBoundingClientRect();
    const indicatorHeight = indicator.offsetHeight;
    const halfHeight = indicatorHeight / 2;
    const visibleTop = Math.max(cardRect.top + 16, 8);
    const visibleBottom = Math.min(cardRect.bottom - 16, window.innerHeight - 8);

    if (visibleBottom - visibleTop < indicatorHeight) {
      indicator.style.opacity = "0";
    } else {
      indicator.style.opacity = "1";
      const centerY = Math.min(
        visibleBottom - halfHeight,
        Math.max(visibleTop + halfHeight, window.innerHeight / 2)
      );
      indicator.style.left = (cardRect.right - indicator.offsetWidth - 12) + "px";
      indicator.style.top = centerY + "px";
    }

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

  card.addEventListener("scroll", updateIndicator, { passive: true });
  window.addEventListener("scroll", updateIndicator, { passive: true });
  window.addEventListener("resize", updateIndicator, { passive: true });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(card);
    observer.observe(document.body);
  }

  updateIndicator();
})();
