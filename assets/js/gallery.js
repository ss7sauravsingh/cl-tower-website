"use strict";

(() => {
  const gallery = document.querySelector("[data-room-gallery]");
  const viewer = document.querySelector("[data-lightbox]");
  if (!gallery || !viewer || typeof viewer.showModal !== "function") return;

  const images = [...gallery.querySelectorAll("[data-gallery-image]")];
  const photo = viewer.querySelector("[data-gallery-photo]");
  const caption = viewer.querySelector("[data-gallery-caption]");
  const counter = viewer.querySelector("[data-gallery-counter]");
  const close = viewer.querySelector("[data-gallery-close]");
  const prev = viewer.querySelector("[data-gallery-prev]");
  const next = viewer.querySelector("[data-gallery-next]");
  const stage = viewer.querySelector("[data-gallery-stage]");
  let current = 0;
  let trigger = null;
  let start = null;
  prev.hidden = next.hidden = images.length < 2;

  function show(index) {
    current = (index + images.length) % images.length;
    const anchor = images[current];
    const description = anchor.querySelector("img").alt;
    const count = (current + 1) + " of " + images.length;
    photo.alt = description;
    photo.src = anchor.href;
    caption.textContent = (anchor.dataset.galleryCaption || description) + " · " + count;
    counter.textContent = count;
    counter.setAttribute("aria-hidden", "true");
  }

  for (const [index, anchor] of images.entries()) {
    anchor.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = anchor;
      show(index);
      viewer.showModal();
      close.focus();
    });
  }
  close.addEventListener("click", () => viewer.close());
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  viewer.addEventListener("keydown", (event) => {
    if (images.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === "ArrowLeft" ? -1 : 1));
  });
  viewer.addEventListener("close", () => {
    photo.removeAttribute("src");
    if (trigger) trigger.focus({ preventScroll: true });
    start = null;
  });
  photo.addEventListener("load", () => photo.classList.add("photo-changing"));
  photo.addEventListener("animationend", () => photo.classList.remove("photo-changing"));
  stage.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    start = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }, { passive: true });
  stage.addEventListener("touchend", (event) => {
    if (!start || !event.changedTouches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    start = null;
    if (images.length > 1 && Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(current + (dx > 0 ? -1 : 1));
    }
  }, { passive: true });
  stage.addEventListener("touchcancel", () => { start = null; });
})();
