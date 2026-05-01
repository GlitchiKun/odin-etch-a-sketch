drawGrid(16);

function drawGrid(size) {
  let container = document.querySelector(".container");

  const PIXEL_SIZE = 32;

  container.style.height = PIXEL_SIZE * size + "px";
  container.style.width = PIXEL_SIZE * size + "px";

  for (let i = 0; i < size * size; i++) {
    let pixel = document.createElement("div");
    pixel.classList.add("pixel");
    pixel.style.minHeight = PIXEL_SIZE + "px";
    pixel.style.minWidth = PIXEL_SIZE + "px";
    container.appendChild(pixel);
  }
}
