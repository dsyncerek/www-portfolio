export default function () {
    if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('/assets/sw.js?cache-bust=1');
        });
    }
}