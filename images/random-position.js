const image = document.getElementById("moon-photographer");
const stage = document.getElementById("moon-stage");

// Choose two random numbers between 0 and 1 on every page load.
const randomX = Math.random();
const randomY = Math.random();

function positionImage() {
    // Calculate the available space so the image stays inside the stage.
    const maxX = Math.max(0, stage.clientWidth - image.offsetWidth);
    const maxY = Math.max(0, stage.clientHeight - image.offsetHeight);

    // Apply the random position in pixels.
    image.style.left = Math.floor(randomX * maxX) + "px";
    image.style.top = Math.floor(randomY * maxY) + "px";
}

// Wait for the image to load, and keep it in bounds if the window resizes.
window.addEventListener("load", positionImage);
window.addEventListener("resize", positionImage);
positionImage();
