const colors = ['#f7ca18', '#ffa371', '#f4d03f', '#a6a8ff', '#fffa86', '#ecf0f1', '#a87bff', '#a2ded0'];
const staticStars = Math.floor(window.innerHeight * window.innerWidth / 10000);
const movingStars = 10;

class Star {
  constructor(move) {
    let size = Math.random() * 3;
    let color = colors[Math.floor(Math.random() * colors.length)];
    this.$elem = $('<span></span>').css({
      'width': size + 'px',
      'height': size + 'px',
      'transform': 'translateX(' + window.innerWidth * Math.random() + 'px) translateY(' + window.innerHeight * Math.random() + 'px)',
      'background': color,
      'box-shadow': '0 0 ' + Math.random() * 10 + 'px ' + color
    });
    this.$elem.appendTo('.sky');
    if (move === true && window.innerWidth >= 992) {
      setTimeout(() => this.move(), 1);
      setInterval(() => this.move(), 180 * 1000);
    }
  }

  move() {
    this.$elem.css('transform', 'translateX(' + window.innerWidth * Math.random() + 'px) translateY(' + window.innerHeight * Math.random() + 'px)');
  }
}

for (let i = 0; i < staticStars; i++) new Star();
for (let i = 0; i < movingStars; i++) new Star(true);
