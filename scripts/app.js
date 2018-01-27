class Galaxy {
    constructor($parent) {
        let $galaxy = document.createElement('div');
        $galaxy.className = 'sky__galaxy';
        $galaxy.style.transform = 'translateX(' + $parent.offsetWidth * Math.random() + 'px) translateY(' + $parent.offsetHeight * Math.random() + 'px)';
        $parent.appendChild($galaxy);
        this.$galaxy = $galaxy;
        this.$parent = $parent;
        setTimeout(() => this.Move(), 1);
        setInterval(() => this.Move(), 180 * 1000);
    }

    AddStar() {
        new Star(this.$galaxy);
    }

    Move() {
        this.$galaxy.style.transform = 'translateX(' + this.$parent.offsetWidth * Math.random() + 'px) translateY(' + this.$parent.offsetHeight * Math.random() + 'px)';
    }
}

class Star {
    constructor($parent) {
        let size = Math.random() * 3;
        let color = colors[Math.floor(Math.random() * colors.length)];
        let $star = document.createElement('span');
        $star.style.width = size + 'px';
        $star.style.height = size + 'px';
        $star.style.background = color;
        $star.style.transform = 'translateX(' + $parent.offsetWidth * Math.random() + 'px) translateY(' + $parent.offsetHeight * Math.random() + 'px)';
        $star.style['box-shadow'] = '0 0 ' + Math.random() * 10 + 'px ' + color;
        $parent.appendChild($star);
    }
}

const $sky = document.getElementsByClassName('sky')[0];
const colors = ['#f7ca18', '#ffa371', '#f4d03f', '#a6a8ff', '#fffa86', '#ecf0f1', '#a87bff', '#a2ded0'];

const galaxies = $sky.offsetWidth >= 992 ? 10 : 5;
const starsInGalaxy = Math.floor($sky.offsetHeight * $sky.offsetWidth / 100000);
const staticStars = Math.floor($sky.offsetHeight * $sky.offsetWidth / 10000);

for (let i = 0; i < galaxies; i++) {
    let galaxy = new Galaxy($sky);
    for (let j = 0; j < starsInGalaxy; j++) galaxy.AddStar();
}

for (let i = 0; i < staticStars; i++) new Star($sky);
