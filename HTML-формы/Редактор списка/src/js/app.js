import ProductService from './ProductService.js';
import ProductTable from './ProductTable.js';
import ProductPopover from './ProductPopover.js';

const addBtn = document.querySelector('.add-btn');
const tbody = document.querySelector('.tbody');
const popoverDiv = document.querySelector('.popover-div');

const service = new ProductService();
const table = new ProductTable(tbody);
const popover = new ProductPopover(popoverDiv);

service.add('iPhone', 100000);

function render() {
    table.render(service.getProducts());
}

addBtn.addEventListener('click', () => {
    popover.openAdd();
});

table.bindEvents(
    (id) => {
        const product = service.getProductById(id);

        if (product) {
            popover.openEdit(product);
        }
    },

    (id) => {
        service.delete(id);
        render();
    }
);

popover.bindEvents((id, name, price) => {
    const errors = service.validate(name, price);

    if (Object.keys(errors).length > 0) {
        popover.showErrors(errors);
        return;
    }

    if (id === null) {
        service.add(name, price);
    } else {
        service.update(id, name, price);
    }

    popover.close();
    render();
});

render();