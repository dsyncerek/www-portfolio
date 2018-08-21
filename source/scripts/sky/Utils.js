export default class Utils {
    static getRandomTransform(width, height) {
        return 'translateX(' + width * Math.random() + 'px) translateY(' + height * Math.random() + 'px)';
    }

    static getRandomColor() {
        const colors = ['#f7ca18', '#ffa371', '#f4d03f', '#a6a8ff', '#fffa86', '#ecf0f1', '#a87bff', '#a2ded0'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}