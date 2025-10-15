// Mobile nav toggle
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-nav-toggle]");
  if (t) {
    document.querySelector(".nav-links")?.classList.toggle("open");
  }
});

window.addEventListener("resize", function () {
  const iframeContainer = document.querySelector(".iframe-container");
  const width = window.innerWidth;

  if (width <= 480) {
    iframeContainer.style.paddingBottom = "100%"; // Ratio 1:1 pour les mobiles
  } else if (width <= 768) {
    iframeContainer.style.paddingBottom = "75%"; // Ratio 4:3 pour les tablettes
  } else {
    iframeContainer.style.paddingBottom = "56.25%"; // Ratio 16:9 pour les grands écrans
  }
});
