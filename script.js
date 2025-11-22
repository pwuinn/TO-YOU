const button = document.getElementById('showBtn');
const image = document.getElementById('dotty_flying');
const music = document.getElementById('bgMusic');

function spawnHearts() {
    const heartsContainer = document.getElementById('hearts');
    const heart = document.createElement('div');

    heart.classList.add('heart');
    heart.innerText = '❤︎';

    heart.style.left = Math.random() * 100 + "%";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
}

button.addEventListener('click', () => {
    image.style.opacity = 1; // fade in the image
    image.classList.add('floating');   // start floating
    button.style.display = 'none';     // hide button
    music.play();

    setInterval(spawnHearts, 350);
});

