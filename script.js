drawGrid(16);

function newGrid() {
  let size = prompt("How many square per side ?", "16");

  if (isNaN(Number.parseInt(size)) || size < 0 || size > 100) {
    alert("The number of square should be a number between 0 and 100");
    return;
  }

  clearGrid();
  drawGrid(size);
}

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

    pixel.addEventListener("mouseenter", () => {
      pixel.style.backgroundColor = "black";
    });

    container.appendChild(pixel);
  }
}

function clearGrid() {
  let container = document.querySelector(".container");
  container.remove();

  let newContainer = document.createElement("div");
  newContainer.classList.add("container");

  document.querySelector("body").appendChild(newContainer);
}
