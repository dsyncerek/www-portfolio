import { getRandomColor, getRandomTransform } from './utils.ts';

type StarOptions = {
  movable?: boolean;
  color?: string;
  size?: number;
};

export default class Star {
  private readonly $element: HTMLElement;

  constructor(
    private $parent: HTMLElement,
    { movable = true, color, size }: StarOptions = {},
  ) {
    this.$element = this.createDOMElement(size, color);
    this.$parent.appendChild(this.$element);

    if (movable) {
      this.move();
      setInterval(() => this.move(), 180 * 1000);
    }
  }

  createDOMElement(size = Math.random() * 3, color = getRandomColor()) {
    const $element = document.createElement('span');
    $element.className = 'star';
    $element.style.width = size + 'px';
    $element.style.height = size + 'px';
    $element.style.background = color;
    $element.style.boxShadow = '0 0 ' + Math.random() * 10 + 'px ' + color;
    $element.style.transform = getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
    return $element;
  }

  move() {
    this.$element.style.transform = getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
  }
}
