import Galaxy from './Galaxy.ts';
import Star from './Star.ts';

type SkyOptions = {
  galaxies: number;
  starsInGalaxy: number;
  freeStaticStars: number;
  freeMovableStars: number;
  movable: boolean;
};

export default class Sky {
  private readonly $element: HTMLElement;

  constructor(options: SkyOptions) {
    this.$element = this.createDOMElement();
    document.body.appendChild(this.$element);
    this.createChildren(options);
  }

  createDOMElement() {
    const $element = document.createElement('div');
    $element.className = 'sky';
    return $element;
  }

  createChildren(options: SkyOptions) {
    for (let i = 0; i < options.galaxies; i++) {
      new Galaxy(this.$element, { stars: options.starsInGalaxy, movable: options.movable });
    }

    for (let i = 0; i < options.freeStaticStars; i++) {
      new Star(this.$element, { movable: false });
    }

    for (let i = 0; i < options.freeMovableStars; i++) {
      new Star(this.$element, { movable: options.movable });
    }
  }
}
