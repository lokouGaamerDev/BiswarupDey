// ================= IMAGE HOVER EFFECT =================
const imageWrap = document.querySelector(".img-wrap");

if (imageWrap) {
  const profileImage = imageWrap.querySelector("img");

  if (profileImage) {
    imageWrap.addEventListener("pointermove", (event) => {
      // Avoid motion on touch devices and when the user requests reduced motion.
      if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const rect = imageWrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
      const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

      profileImage.style.transform = `translate(${offsetX * 10}px, ${offsetY * 10}px)`;
    });

    imageWrap.addEventListener("pointerleave", () => {
      profileImage.style.transform = "translate(0, 0)";
    });
  }
}
