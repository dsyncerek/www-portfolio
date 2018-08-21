import Utils from './Utils';

export default class Star {
    constructor($parent, {movable = true, color, size} = {}) {
        this.$parent = $parent;
        this.$parent.appendChild(this.createDOMElement(size, color));

        if (movable) {
            this.move();
            setInterval(() => this.move(), 180 * 1000);
        }
    }

    createDOMElement(size = Math.random() * 3, color = Utils.getRandomColor()) {
        this.$element = document.createElement('span');
        this.$element.className = 'sky__star';
        this.$element.style.width = size + 'px';
        this.$element.style.height = size + 'px';
        this.$element.style.background = color;
        this.$element.style.boxShadow = '0 0 ' + Math.random() * 10 + 'px ' + color;
        this.$element.style.transform = Utils.getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
        return this.$element;
    }

    move() {
        this.$element.style.transform = Utils.getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
    }
}