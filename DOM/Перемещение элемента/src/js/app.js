import goblin from '../img/goblin.png';

const cells = document.querySelectorAll('.cell');
let activeCell;
let nextCell;

const img = document.createElement('img');
img.src = goblin;

callback();
setInterval(callback, 2000);

function callback() {
  do {
    nextCell = Math.floor(Math.random() * cells.length);
  } while (nextCell === activeCell)
  
  activeCell = nextCell;
  cells[activeCell].appendChild(img);
}
