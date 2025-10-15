const box = document.getElementById("box");
const moveStep = 30; // pixels per arrow press

let posX = window.innerWidth / 2;
let posY = window.innerHeight / 2;

// Keep box within visible area
function clampPosition() {
  const boxWidth = box.offsetWidth;
  const boxHeight = box.offsetHeight;

  posX = Math.max(0, Math.min(posX, window.innerWidth - boxWidth));
  posY = Math.max(0, Math.min(posY, window.innerHeight - boxHeight));
}

// Update visual position
function updateBoxPosition() {
  box.style.left = `${posX}px`;
  box.style.top = `${posY}px`;
}

// Arrow key movement
window.addEventListener("keydown", (event) => {
  let moved = false;
  switch (event.key) {
    case "ArrowUp":
      posY -= moveStep;
      moved = true;
      break;
    case "ArrowDown":
      posY += moveStep;
      moved = true;
      break;
    case "ArrowLeft":
      posX -= moveStep;
      moved = true;
      break;
    case "ArrowRight":
      posX += moveStep;
      moved = true;
      break;
  }

  if (moved) {
    clampPosition();
    updateBoxPosition();
  }
});

// Move box to mouse click position
document.addEventListener("click", (event) => {
  const boxWidth = box.offsetWidth;
  const boxHeight = box.offsetHeight;

  posX = event.clientX - boxWidth / 2;
  posY = event.clientY - boxHeight / 2;

  clampPosition();
  updateBoxPosition();
});

// Re-center or adjust when window resizes
window.addEventListener("resize", () => {
  clampPosition();
  updateBoxPosition();
});
