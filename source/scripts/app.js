const colors = ['#f5d76e', '#f7ca18', '#f4d03f', '#ececec', '#ecf0f1', '#a2ded0'];
const count = 100;

class Star {
  constructor() {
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
    if (window.innerWidth >= 992) {
      setTimeout(() => this.move(), 1);
      setInterval(() => this.move(), 180 * 1000);
    }
  }

  move() {
    this.$elem.css('transform', 'translateX(' + window.innerWidth * Math.random() + 'px) translateY(' + window.innerHeight * Math.random() + 'px)');
  }
}

for (let i = 0; i < count; i++) new Star();
