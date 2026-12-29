const addBtn = document.querySelector('.add-btn');
const popoverDiv = document.querySelector('.popover-div');
const popoverCancel = document.querySelector('.popover-cancel');
const form = document.querySelector('.form');
const tbody = document.querySelector('.tbody');
let idEditProd = null;
let idNew = 2;

const nameInput = document.getElementById('product-name');
const priceInput = document.getElementById('product-price');
const nameError = document.querySelector('.name-error');
const priceError = document.querySelector('.price-error');

let products = [
    { id: 1, name: 'iPhone', price: 100000 }
];

renderProducts();

addBtn.addEventListener('click', () => {
    form.reset();
    cleanError();
    popoverDiv.showPopover();
    idEditProd = null;
})

popoverCancel.addEventListener('click', () => {
    popoverDiv.hidePopover();
})


tbody.addEventListener('click', (e) => {
    const btn = e.target.closest('button');

    if (!btn) return;

    const row = btn.closest('tr');
    const id = Number(row.dataset.id);
    const product = products.find(p => p.id === id);

    if (btn.classList.contains('btn-edit')) {
        nameInput.value = product.name;
        priceInput.value = product.price;
        cleanError();
        popoverDiv.showPopover();
        idEditProd = id;
    }

    if (btn.classList.contains('btn-delete')) {
        products = products.filter(p => p.id !== id)
        renderProducts();
    }
})

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if(idEditProd === null) {
        let productNew = {id: idNew, name: nameInput.value.trim(), price: Number(priceInput.value) };
        idNew++;
        products.push(productNew);
    } else {
        const product = products.find(p => p.id === idEditProd);
        product.name = nameInput.value.trim();
        product.price = Number(priceInput.value);
    }
    popoverDiv.hidePopover();
    renderProducts();
})

function renderProducts() {
    tbody.replaceChildren();

    products.forEach(product => {
        const tr = document.createElement('tr');
        const nameTd = document.createElement('td');
        const priceTd = document.createElement('td');
        const btnTd = document.createElement('td');

        const btnEdit = document.createElement('button');
        const btnDelete = document.createElement('button');


        nameTd.textContent = product.name;
        priceTd.textContent = product.price;

        btnEdit.textContent = '✎';
        btnEdit.classList.add('btn', 'btn-edit')
        btnEdit.type = 'button';

        btnDelete.textContent = '✕';
        btnDelete.classList.add('btn', 'btn-delete')
        btnDelete.type = 'button';

        btnTd.append(btnEdit, btnDelete);

        tr.dataset.id = product.id;
        tr.append(nameTd, priceTd, btnTd);

        tbody.appendChild(tr);
    })
}

function validateForm() {
    let nameCheck = nameInput.value.trim();
    if(nameCheck === '') {
        nameError.textContent = 'Нельзя добавить товар без имени';
        nameInput.classList.add('input-error');
        return false;
    } else {
        nameError.textContent = '';
        nameInput.classList.remove('input-error');
    }

    const priceCheck = Number(priceInput.value);

    if (!Number.isFinite(priceCheck) || priceCheck <= 0) {
        priceError.textContent = 'Стоимость должна быть положительным числом';
        priceInput.classList.add('input-error');
        return false;
    } else {
        priceError.textContent = '';
        priceInput.classList.remove('input-error');
    }

    return true;
}

function cleanError() {
    nameError.textContent = '';
    nameInput.classList.remove('input-error');

    priceError.textContent = '';
    priceInput.classList.remove('input-error');
}

nameInput.addEventListener('input', () => {
    nameError.textContent = '';
    nameInput.classList.remove('input-error');
})

priceInput.addEventListener('input', () => {
    priceError.textContent = '';
    priceInput.classList.remove('input-error');
})

