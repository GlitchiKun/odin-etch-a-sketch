const GRID_SIZE = 960;

let gridSize = 16;
drawGrid(gridSize);

function newGrid() {
  let size = prompt("How many square per side ?", gridSize);

  if (isNaN(Number.parseInt(size)) || size < 0 || size > 100) {
    alert("The number of square should be a number between 0 and 100");
    return;
  }

  clearGrid();
  drawGrid(size);
}

function drawGrid(size) {
  let container = document.querySelector(".container");

  container.style.height = GRID_SIZE + "px";
  container.style.width = GRID_SIZE + "px";

  for (let i = 0; i < size * size; i++) {
    let pixel = document.createElement("div");
    pixel.style.minHeight = GRID_SIZE / size + "px";
    pixel.style.minWidth = GRID_SIZE / size + "px";

    pixel.addEventListener("mouseenter", (e) => {
      if (!pixel.classList.contains("colored")) {
        pixel.style.backgroundColor = getRandomColor();
        pixel.classList.add("colored");
      } else {
        pixel.style.opacity = Math.min(Number(pixel.style.opacity) + 0.1, 1.0);
      }
    });

    container.appendChild(pixel);

    gridSize = size;
  }
}

function clearGrid() {
  let container = document.querySelector(".container");
  container.remove();

  let newContainer = document.createElement("div");
  newContainer.classList.add("container");

  document.querySelector("body").appendChild(newContainer);
}

function getRandomColor() {
  return (
    "#" +
    Math.floor(0xffffff * Math.random())
      .toString(16)
      .padStart(0, 6)
  );
}
