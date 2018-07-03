class Star {
    constructor($parent, {movable = true} = {}) {
        this.$parent = $parent;

        let size = Math.random() * 3;
        let color = Star.getRandomColor();
        let transform = this.getRandomTransform();

        this.$element = document.createElement('span');
        this.$element.style.width = size + 'px';
        this.$element.style.height = size + 'px';
        this.$element.style.background = color;
        this.$element.style.boxShadow = '0 0 ' + Math.random() * 10 + 'px ' + color;
        this.$element.style.transform = transform;
        $parent.appendChild(this.$element);

        if (movable) {
            this.move();
            setInterval(() => this.move(), 180 * 1000);
        }
    }

    move() {
        this.$element.style.transform = this.getRandomTransform();
    }

    getRandomTransform() {
        return 'translateX(' + this.$parent.offsetWidth * Math.random() + 'px) translateY(' + this.$parent.offsetHeight * Math.random() + 'px)';
    }

    static getRandomColor() {
        let colors = ['#f7ca18', '#ffa371', '#f4d03f', '#a6a8ff', '#fffa86', '#ecf0f1', '#a87bff', '#a2ded0'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

class Galaxy {
    constructor($parent, {stars = 3, movable = true} = {}) {
        this.$parent = $parent;

        this.$element = document.createElement('div');
        this.$element.className = 'sky__galaxy';
        this.$element.style.transform = this.getRandomTransform();
        $parent.appendChild(this.$element);

        for (let i = 0; i < stars; i++) this.addStar();

        if (movable) {
            this.move();
            setInterval(() => this.move(), 180 * 1000);
        }
    }

    addStar() {
        new Star(this.$element, {movable: false});
    }

    move() {
        this.$element.style.transform = this.getRandomTransform();
    }

    getRandomTransform() {
        return 'translateX(' + this.$parent.offsetWidth * Math.random() + 'px) translateY(' + this.$parent.offsetHeight * Math.random() + 'px)';
    }
}

class Sky {
    constructor(options = {galaxies: 1, starsInGalaxy: 1, freeStaticStars: 1, freeMovableStars: 1}) {
        this.options = options;

        this.$element = document.createElement('div');
        this.$element.className = 'sky';
        document.body.appendChild(this.$element);

        for (let i = 0; i < this.options.galaxies; i++) this.addGalaxy(this.options.starsInGalaxy);
        for (let i = 0; i < this.options.freeStaticStars; i++) this.addStar(false);
        for (let i = 0; i < this.options.freeMovableStars; i++) this.addStar(true);
    }

    addGalaxy(stars) {
        new Galaxy(this.$element, {stars});
    }

    addStar(movable) {
        new Star(this.$element, {movable});
    }
}

(function(window) {
    new Sky({
        galaxies: window.innerWidth >= 992 ? 10 : 5,
        starsInGalaxy: Math.floor(window.innerHeight * window.innerWidth / 100000),
        freeMovableStars: Math.floor(window.innerHeight * window.innerWidth / 10000),
        freeStaticStars: Math.floor(window.innerHeight * window.innerWidth / 50000),
    });
})(window);