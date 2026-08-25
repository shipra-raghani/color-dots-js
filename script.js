let reset = document.getElementById("Reset");
let undo = document.getElementById("Undo");
let redo = document.getElementById("Redo");
let circles = [];
let deletedCircles = [];
let colors = [
  "#6A1B9A", // dark purple
  "#AD1457", // dark pink
  "#C62828", // dark red
  "#EF6C00", // dark orange
  "#F9A825", // dark yellow
  "#2E7D32", // dark green
  "#00838F", // dark cyan
  "#1565C0", // dark blue
  "#283593", // indigo
  "#4527A0", // violet
  "#6D4C41", // brown
  "#37474F", // blue grey
];
reset.disabled = true;
redo.disabled = true;
undo.disabled = true;

function updateButtons() {
  reset.disabled = circles.length === 0;
  undo.disabled = circles.length === 0;
  redo.disabled = deletedCircles.length === 0;
  reset.style.opacity = reset.disabled ? 0.4 : 1;
  redo.style.opacity = redo.disabled ? 0.4 : 1;
  undo.style.opacity = undo.disabled ? 0.4 : 1;
}
updateButtons();
window.addEventListener("click", (event) => {
  if (
    event.target === reset ||
    event.target === redo ||
    event.target === undo
  ) {
    return;
  }
  let x = event.clientX;
  let y = event.clientY;

  let circle = document.createElement("div");
  circle.classList.add("circle");

  circle.style.position = "absolute";
  circle.style.left = x + "px";
  circle.style.top = y + "px";

  let color;

  do {
    color = colors[Math.floor(Math.random() * colors.length)];
  } while (circles.length > 0 && color === circles[circles.length - 1].color);
  

  circle.style.backgroundColor = color;
  document.body.appendChild(circle);
  circles.push(circle);
  updateButtons();
});

reset.addEventListener("click", () => {
  circles.forEach((circle) => {
    circle.remove();
  });
  circles = [];
  deletedCircles = [];
  updateButtons();
});

undo.addEventListener("click", () => {
  let circle = circles.pop();
  if (circle) {
    circle.remove();
    deletedCircles.push(circle);
  }
  updateButtons();
});
redo.addEventListener("click", () => {
  let circle = deletedCircles.pop();

  if (circle) {
    document.body.appendChild(circle);
    circles.push(circle);
  }
  updateButtons();
});
