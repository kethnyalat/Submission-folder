// Add as many photo paths as you like; the page cycles through them.
const photos = ["photo.jpeg", "photo.jpeg"];

const img = document.getElementById("profilePhoto");

function show(index) {
  current = (index + photos.length) % photos.length;
  img.src = photos[current];
}

document.getElementById("nextBtn").addEventListener("click", () => show(current + 1));
document.getElementById("prevBtn").addEventListener("click", () => show(current - 1));
img.addEventListener("click", () => show(current + 1));