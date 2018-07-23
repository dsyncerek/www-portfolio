class Utils {
    static getRandomTransform(width, height) {
        return 'translateX(' + width * Math.random() + 'px) translateY(' + height * Math.random() + 'px)';
    }

    static getRandomColor() {
        const colors = ['#f7ca18', '#ffa371', '#f4d03f', '#a6a8ff', '#fffa86', '#ecf0f1', '#a87bff', '#a2ded0'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

class Star {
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

class Galaxy {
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

class Sky {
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

(function (window) {
    new Sky({
        galaxies: window.innerWidth >= 992 ? 10 : 5,
        starsInGalaxy: Math.floor(window.innerHeight * window.innerWidth / 100000),
        freeMovableStars: Math.floor(window.innerHeight * window.innerWidth / 10000),
        freeStaticStars: Math.floor(window.innerHeight * window.innerWidth / 50000),
    });
})(window);