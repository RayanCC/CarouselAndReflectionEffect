document.addEventListener("DOMContentLoaded", function () {
  const carousel = document.getElementById("carousel");

  const imageNames = [
    "img1.jpg",
    "img2.jpg",
    "img3.jpg",
    "img4.jpg",
    "img5.jpg",
    "img6.jpg",
  ];
  const imagePaths = imageNames.map((name) => `images/${name}`);

  const totalImages = imagePaths.length;
  const angleIncrement = 360 / totalImages;
  const radius = 320;

  imagePaths.forEach((path, index) => {
    const item = document.createElement("div");
    item.className = "item";

    const img = document.createElement("img");
    img.src = path;
    img.alt = `img ${index + 1}`;

    item.appendChild(img);

    const angle = angleIncrement * index;
    item.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
    carousel.appendChild(item);
  });

  carousel.style.animation = `rotate ${totalImages * 4}s infinite linear`;
});
