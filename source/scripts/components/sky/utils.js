export const starColors = [
  '#f7ca18',
  '#ffa371',
  '#f4d03f',
  '#a6a8ff',
  '#fffa86',
  '#ecf0f1',
  '#a87bff',
  '#a2ded0',
];

export function getRandomTransform(width, height) {
  return 'translateX(' + width * Math.random() + 'px) translateY(' + height * Math.random() + 'px)';
}

export function getRandomColor() {
  return starColors[Math.floor(Math.random() * starColors.length)];
}
