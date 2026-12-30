const gridContainer = document.querySelector('#grid-container');
const resizeButton = document.querySelector('#resize-btn');

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size = 16) {
  gridContainer.replaceChildren();
  gridContainer.style.setProperty('--grid-size', size);

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');

    square.classList.add('square');

    square.addEventListener('mouseenter', () => {
      square.style.backgroundColor = getRandomColor();
    });

    gridContainer.appendChild(square);
  }
}

resizeButton.addEventListener('click', () => {
  const input = prompt('Enter the number of squares per side (1–100):');

  if (input === null) return;

  const size = Number(input);

  if (!Number.isInteger(size) || size < 1 || size > 100) {
    alert('Please enter a whole number between 1 and 100.');
    return;
  }

  createGrid(size);
});

createGrid();
