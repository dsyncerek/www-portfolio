import { getRandomTransform } from './utils.ts';
import Star from './Star.ts';

type GalaxyOptions = {
  stars?: number;
  movable?: boolean;
};

export default class Galaxy {
  private readonly $element: HTMLElement;

  constructor(
    private $parent: HTMLElement,
    { stars = 3, movable = true }: GalaxyOptions = {},
  ) {
    this.$element = this.createDOMElement();
    this.$parent.appendChild(this.$element);
    this.createChildren(stars);

    if (movable) {
      this.move();
      setInterval(() => this.move(), 180 * 1000);
    }
  }

  createDOMElement() {
    const $element = document.createElement('div');
    $element.className = 'galaxy';
    $element.style.transform = getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
    return $element;
  }

  createChildren(stars: number) {
    for (let i = 0; i < stars; i++) {
      new Star(this.$element, { movable: false });
    }
  }

  move() {
    this.$element.style.transform = getRandomTransform(this.$parent.offsetWidth, this.$parent.offsetHeight);
  }
}
