export default class ProductPopover {
    constructor(popoverDiv) {
        this.popoverDiv = popoverDiv;
        this.form = popoverDiv.querySelector('.form');
        this.popoverCancel = popoverDiv.querySelector('.popover-cancel');

        this.nameInput = popoverDiv.querySelector('#product-name');
        this.priceInput = popoverDiv.querySelector('#product-price');

        this.nameError = popoverDiv.querySelector('.name-error');
        this.priceError = popoverDiv.querySelector('.price-error');

        this.idEditProd = null;
    }

    openAdd() {
        this.idEditProd = null;
        this.form.reset();
        this.cleanError();
        this.popoverDiv.showPopover();
    }

    openEdit(product) {
        this.idEditProd = product.id;
        this.nameInput.value = product.name;
        this.priceInput.value = product.price;

        this.cleanError();
        this.popoverDiv.showPopover();
    }

    close() {
        this.popoverDiv.hidePopover();
    }

    showErrors(errors) {
        this.cleanError();

        if (errors.name) {
            this.nameError.textContent = errors.name;
            this.nameInput.classList.add('input-error');
        }

        if (errors.price) {
            this.priceError.textContent = errors.price;
            this.priceInput.classList.add('input-error');
        }
    }

    cleanError() {
        this.nameError.textContent = '';
        this.nameInput.classList.remove('input-error');

        this.priceError.textContent = '';
        this.priceInput.classList.remove('input-error');
    }

    bindEvents(onSave) {
        this.popoverCancel.addEventListener('click', () => {
            this.close();
        });

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();

            onSave(
                this.idEditProd,
                this.nameInput.value,
                this.priceInput.value
            );
        });

        this.nameInput.addEventListener('input', () => {
            this.nameError.textContent = '';
            this.nameInput.classList.remove('input-error');
        });

        this.priceInput.addEventListener('input', () => {
            this.priceError.textContent = '';
            this.priceInput.classList.remove('input-error');
        });
    }
}