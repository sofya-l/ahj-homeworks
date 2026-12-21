export default class Game {
    constructor(goblin) {
        this.table = document.querySelector('.table');
        this.goblin = goblin;
        this.bit = false;
        this.counterMiss = 0;
        this.counterHit = 0;
    }

    hit() {
        const hitCount = document.querySelector('.hits');
        this.table.addEventListener('click', (event) => {
            if(event.target === this.goblin.img && this.bit !== true) {
                this.counterHit += 1; 
                this.bit = true;
                hitCount.textContent = this.counterHit;
                this.goblin.img.remove();
            }
        });
    }

    miss() {
        const missCount = document.querySelector('.misses');
        this.counterMiss += 1;
        missCount.textContent = this.counterMiss;
      
    }

    start() {
        this.goblin.randomCell();
        this.hit();
        let session = setInterval(() => {
                if(this.bit === false) this.miss();
                if(this.counterMiss === 5) {
                    this.goblin.img.remove();
                    alert('Проигрыш');
                    clearInterval(session);
                    return;
                }
                this.goblin.randomCell();
                this.bit = false;
            }, 1000);
    }
}