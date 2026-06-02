const carousels = document.querySelectorAll("[data-carousel]");

carousels.forEach((carousel, index) => {
  const track = carousel.querySelector(".track");
  const originals = Array.from(track.children);
  originals.forEach((item) => track.appendChild(item.cloneNode(true)));

  let offset = 0;
  let last = performance.now();
  let paused = false;
  let dragging = false;
  let startX = 0;
  let startOffset = 0;
  const speed = index === 1 ? 34 : 44;

  const getLoopWidth = () => track.scrollWidth / 2;

  const render = () => {
    const loopWidth = getLoopWidth();
    if (loopWidth > 0) {
      offset = ((offset % loopWidth) + loopWidth) % loopWidth;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }
  };

  const tick = (now) => {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!paused && !dragging) {
      offset += speed * delta;
      render();
    }
    requestAnimationFrame(tick);
  };

  carousel.addEventListener("mouseenter", () => {
    paused = true;
  });

  carousel.addEventListener("mouseleave", () => {
    paused = false;
    dragging = false;
    carousel.classList.remove("is-dragging");
  });

  carousel.addEventListener("pointerdown", (event) => {
    dragging = true;
    paused = true;
    startX = event.clientX;
    startOffset = offset;
    carousel.classList.add("is-dragging");
    carousel.setPointerCapture(event.pointerId);
  });

  carousel.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    offset = startOffset - (event.clientX - startX);
    render();
  });

  carousel.addEventListener("pointerup", (event) => {
    dragging = false;
    paused = false;
    carousel.classList.remove("is-dragging");
    carousel.releasePointerCapture(event.pointerId);
  });

  carousel.addEventListener("pointercancel", () => {
    dragging = false;
    paused = false;
    carousel.classList.remove("is-dragging");
  });

  requestAnimationFrame((now) => {
    last = now;
    requestAnimationFrame(tick);
  });
});
