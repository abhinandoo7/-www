
let images = [
    "img1.jpg",
    "img2.jpg",
    "Picsart_26-05-28_23-55-45-175.jpg",
    "Picsart_26-05-29_00-06-00-988.jpg",
];

let i = 0;
let timer;

function show(n) {
    i = n;
    document.getElementById("slide").src = images[i];
}

function next() {
    i = (i + 1) % images.length;
    show(i);
}

function prev() {
    i = (i - 1 + images.length) % images.length;
    show(i);
}

function auto() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    } else {
        timer = setInterval(next, 2000);
    }
}
