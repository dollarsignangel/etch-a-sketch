const gridContainer = document.querySelector('#grid-container');

function createGrid(size = 16) {
  gridContainer.replaceChildren();
  gridContainer.style.setProperty('--grid-size', size);

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');

    square.classList.add('square');

    square.addEventListener('mouseenter', () => {
      square.style.backgroundColor = 'black';
    });

    gridContainer.appendChild(square);
  }
}

createGrid();
