import Galaxy from './Galaxy';
import Star   from './Star';

export default class Sky {
    constructor(options = {galaxies: 1, starsInGalaxy: 1, freeStaticStars: 1, freeMovableStars: 1}) {
        this.$parent = document.body;
        this.$parent.appendChild(this.createDOMElement());
        this.createElements(options);
    }

    createDOMElement() {
        this.$element = document.createElement('div');
        this.$element.className = 'sky';
        return this.$element;
    }

    createElements(options) {
        for (let i = 0; i < options.galaxies; i++) this.addGalaxy(options.starsInGalaxy);
        for (let i = 0; i < options.freeStaticStars; i++) this.addStar(false);
        for (let i = 0; i < options.freeMovableStars; i++) this.addStar(true);
    }

    addGalaxy(stars) {
        new Galaxy(this.$element, {stars});
    }

    addStar(movable) {
        new Star(this.$element, {movable});
    }
}