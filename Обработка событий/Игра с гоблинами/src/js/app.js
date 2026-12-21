import Goblin from './classes/Goblin.js';
import Game from './classes/Game.js';

const goblin = new Goblin();
const game = new Game(goblin);

game.start();
