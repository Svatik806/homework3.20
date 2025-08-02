const gallery = document.querySelector(".gallery");

window.addEventListener("keydown", (event) => {
  const scrollAmount = 320; // ширина + відступ
  if (event.key === "ArrowRight") {
    gallery.scrollBy({ left: scrollAmount, behavior: "smooth" });
  } else if (event.key === "ArrowLeft") {
    gallery.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  }
});
