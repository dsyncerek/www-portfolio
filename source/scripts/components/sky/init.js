import Sky from "./Sky";

document.addEventListener("DOMContentLoaded", () => {
  new Sky({
    galaxies: window.innerWidth >= 992 ? 10 : 5,
    starsInGalaxy: Math.floor(window.innerHeight * window.innerWidth / 100000),
    freeMovableStars: Math.floor(window.innerHeight * window.innerWidth / 10000),
    freeStaticStars: Math.floor(window.innerHeight * window.innerWidth / 50000),
  });
});
