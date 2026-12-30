const gridContainer = document.querySelector('#grid-container');
const resizeButton = document.querySelector('#resize-btn');
const gridSizeLabel = document.querySelector('#grid-size-label');

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size = 16) {
  gridContainer.replaceChildren();
  gridContainer.style.setProperty('--grid-size', size);

  gridSizeLabel.textContent = `${size} × ${size}`;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');

    square.classList.add('square');
    square.dataset.interactions = 0;

    square.addEventListener('mouseenter', () => {
      const interactions = Number(square.dataset.interactions);

      if (interactions >= 10) return;

      if (interactions === 0) {
        square.dataset.color = getRandomColor();
      }

      const nextInteraction = interactions + 1;
      square.dataset.interactions = nextInteraction;

      const [r, g, b] = square.dataset.color.match(/\d+/g).map(Number);

      const brightness = 1 - nextInteraction / 10;

      square.style.backgroundColor = `rgb(
        ${Math.floor(r * brightness)},
        ${Math.floor(g * brightness)},
        ${Math.floor(b * brightness)}
      )`;
    });

    gridContainer.appendChild(square);
  }
}

resizeButton.addEventListener('click', () => {
  const input = prompt('Enter the number of squares per side (1–100):');

  if (input === null) return;

  const trimmedInput = input.trim();

  if (!/^\d+$/.test(trimmedInput)) {
    alert('Please enter a whole number between 1 and 100.');
    return;
  }

  const size = Number(trimmedInput);

  if (size < 1 || size > 100) {
    alert('Please enter a whole number between 1 and 100.');
    return;
  }

  createGrid(size);
});

createGrid();
