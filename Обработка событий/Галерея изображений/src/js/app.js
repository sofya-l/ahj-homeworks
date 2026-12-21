import ImageCard from './classes/ImageCard.js';

const imageForm = document.querySelector('.image-form');

imageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const img = new Image();
    const imageCard = new ImageCard(img);
    imageCard.render();
})
