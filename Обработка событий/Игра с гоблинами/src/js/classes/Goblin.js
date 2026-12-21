import goblin from '../../img/goblin.png';

export default class Goblin {
    constructor() {
        this.cells = document.querySelectorAll('.cell');
        this.activeCell = null;
        this.img = document.createElement('img');
    }

    add() {
        this.img.src = goblin;
        this.cells[this.activeCell].appendChild(this.img);  
    }

    randomCell() {
        let nextCell;
        do {
            nextCell = Math.floor(Math.random() * this.cells.length);
        } while (nextCell === this.activeCell)
        
        this.activeCell = nextCell;
        this.add();
    }
}
