const openPopup = document.getElementById("openPopup");
const closePopup = document.getElementById("closePopup");
const overlay = document.getElementById("overlay");

openPopup.addEventListener("click", () => {
  overlay.style.display = "flex";
});

closePopup.addEventListener("click", () => {
  overlay.style.display = "none";
});

const introOverlay = document.getElementById("introOverlay");
const closeIntro = document.getElementById("closeIntro");

closeIntro.addEventListener("click", () => {
  introOverlay.style.display = "none"; 
});

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    tabContents.forEach(tc => tc.classList.remove('active'));
    document.getElementById(target).classList.add('active');
  });
});

const openSpecs = document.getElementById("openSpecs");
const closeSpecs = document.getElementById("closeSpecs");
const specsOverlay = document.getElementById("specsOverlay");

openSpecs.addEventListener("click", () => {
  specsOverlay.style.display = "flex";
});

closeSpecs.addEventListener("click", () => {
  specsOverlay.style.display = "none";
});

const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxImg = document.getElementById('lightboxImg');
const images = document.querySelectorAll('.lightbox-img');

images.forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxOverlay.style.display = 'flex';
  });
});

lightboxOverlay.addEventListener('click', () => {
  lightboxOverlay.style.display = 'none';
});

const mainContent = document.getElementById("mainContent");

closeIntro.addEventListener("click", () => {
  introOverlay.style.display = "none";
  mainContent.style.display = "block";
});



