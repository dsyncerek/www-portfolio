class Galaxy {
  constructor() {
    this.$elem = $('<div class="sky__galaxy"></div>').css({
      'transform': 'translateX(' + $(window).width() * Math.random() + 'px) translateY(' + $(window).height() * Math.random() + 'px)',
    });
    this.$elem.appendTo('.sky');
    setTimeout(() => this.Move(), 1);
    setInterval(() => this.Move(), 180 * 1000);
  }

  AddStar() {
    new Star(this.$elem);
  }

  Move() {
    this.$elem.css('transform', 'translateX(' + $(window).width() * Math.random() + 'px) translateY(' + $(window).height() * Math.random() + 'px)');
  }
}

class Star {
  constructor($galaxy) {
    let size = Math.random() * 3;
    let color = colors[Math.floor(Math.random() * colors.length)];
    this.$elem = $('<span></span>').css({
      'width': size + 'px',
      'height': size + 'px',
      'transform': 'translateX(' + $galaxy.width() * Math.random() + 'px) translateY(' + $galaxy.height() * Math.random() + 'px)',
      'background': color,
      'box-shadow': '0 0 ' + Math.random() * 10 + 'px ' + color
    });
    this.$elem.appendTo($galaxy);
  }
}

const colors = ['#f7ca18', '#ffa371', '#f4d03f', '#a6a8ff', '#fffa86', '#ecf0f1', '#a87bff', '#a2ded0'];
const galaxies = 10;
const starsInGalaxy = Math.floor($(window).height() * $(window).width() / 50000);

for (let i = 0; i < galaxies; i++) {
  let galaxy = new Galaxy();
  for (let j = 0; j < starsInGalaxy; j++) galaxy.AddStar();
}
