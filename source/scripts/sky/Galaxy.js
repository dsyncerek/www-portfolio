import Utils from './Utils';
import Star  from './Star';

export default class Galaxy {
    constructor($parent, {stars = 3, movable = true} = {}) {
        this.$parent = $parent;
        this.$parent.appendChild(this.createDOMElement());
        this.createElements(stars);

        if (movable) {
            this.move();
            setInterval(() => this.move(), 180 * 1000);
        }
    }

    createDOMElement() {
        this.$element = document.createElement('div');
        this.$element.className = 'sky__galaxy';
        this.$element.style.transform = Utils.getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
        return this.$element;
    }

    createElements(stars) {
        for (let i = 0; i < stars; i++) this.addStar();
    }

    addStar() {
        new Star(this.$element, {movable: false});
    }

    move() {
        this.$element.style.transform = Utils.getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
    }
}