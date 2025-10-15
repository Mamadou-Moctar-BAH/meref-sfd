// Mobile nav toggle
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-nav-toggle]");
  if (t) {
    document.querySelector(".nav-links")?.classList.toggle("open");
  }
});

// Récupérer l'élément où afficher les images
const galleryContainer = document.getElementById("photoGallery");

// Tableau d'images à afficher
const imageNames = [
  "image1.jpg",
  "image2.jpg",
  "image3.jpg",
  "image4.jpg",
  "image5.jpg",
  "image6.jpg",
  "Capture.JPG47.JPG",
  "Capture.JPG41.JPG",
  "Capture.JPG43.JPG",
  "Capture.JPG44.JPG",
  "Capture.JPG45.JPG",
  "Capture.JPG46.JPG",
  "20211130_095002.jpg",
  "20220503_080811.jpg",
  "20220721_093637.jpg",
  "Capture.JPG5.JPG",
  "Capture.JPG10.JPG",
  "Capture.JPG12.JPG",
  "Capture.JPG17.JPG",
  "Capture.JPG18.JPG",
  "Capture.JPG19.JPG",
  "Capture.JPG24.JPG",
  "Capture.JPG29.JPG",
  "Capture.JPG30.JPG",
  "Capture.JPG32.JPG",
  "Capture.JPG33.JPG",
  "Capture.JPG36.JPG",
  "Capture.JPG37.JPG",
  "Capture.JPG39.JPG",
  "Capture.JPG40 (1).JPG",
  "Capture.JPG40.JPG",
  "Capture.JPG48.JPG",
  "Capture.JPG49.JPG",
  "DSC_7319.JPG",
  "DSC_7326.JPG",
  "DSC_7360.JPG",
  "DSC_7375.JPG",
  "DSC_7470.JPG",
  "DSC_7719.JPG",
  "DSC_7750.JPG",
  "Formation_ personnel_meref.JPG",
  "IMG_0682.JPG",
  "IMG_0818.JPG",
  "IMG-20221022-WA0001.jpg",
  "Mission_RDC.jpg",
  "Pdt_APSFD.JPG",
  "Rencontre_partenaireKFW.jpg",
  "Salon_numerique_ Koulikoro.JPG",
];

// Fonction pour ajouter les images à la galerie
function loadGalleryImages() {
  imageNames.forEach((imageName) => {
    const galleryItem = document.createElement("div");
    galleryItem.classList.add("gallery-item");

    const imageElement = document.createElement("img");
    imageElement.src = `assets/${imageName}`;
    imageElement.alt = `Image ${imageName}`;

    galleryItem.appendChild(imageElement);
    galleryContainer.appendChild(galleryItem);
  });
}

// Charger les images lors du chargement de la page
window.onload = loadGalleryImages;

// Désactiver le clic droit sur les images
document.addEventListener("contextmenu", function (e) {
  if (e.target.tagName === "IMG") {
    e.preventDefault();
  }
});
