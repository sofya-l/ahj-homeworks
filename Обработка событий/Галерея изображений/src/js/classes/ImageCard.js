export default class ImageCard{
    constructor(img) {
        this.img = img;
    }

    render() {
        const imageUrl = document.querySelector('.image-url');
        const imageName = document.querySelector('.image-name');
        const urlError = document.querySelector('.url-error');
        const gallery = document.querySelector('.gallery');
        
        this.img.addEventListener('load', () => {
            urlError.hidden = true;
            const imageDiv = document.createElement('div');
            imageDiv.classList.add('image-card');
            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.classList.add('delete-btn');
            this.img.classList.add('image');

            gallery.appendChild(imageDiv);
            imageDiv.append(this.img, deleteBtn);

            imageName.value = '';
            imageUrl.value = '';

            deleteBtn.addEventListener('click', () => {
                imageDiv.remove();
            })
        }); 

        this.img.addEventListener('error', () => {
            urlError.hidden = false;
        });
        
        this.img.alt = imageName.value.trim();
        this.img.src = imageUrl.value.trim();
    }
}