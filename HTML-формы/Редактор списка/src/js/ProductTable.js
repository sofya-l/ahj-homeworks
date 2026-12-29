export default class ProductTable {
    constructor(tbody) {
        this.tbody = tbody;
    }

    render(products) {
        this.tbody.replaceChildren();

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

            this.tbody.appendChild(tr);
        })
    }

    bindEvents(onEdit, onDelete) {
        this.tbody.addEventListener('click', (e) => {
            const btn = e.target.closest('button');

            if (!btn) return;

            const row = btn.closest('tr');
            const id = Number(row.dataset.id);

            if (btn.classList.contains('btn-edit')) {
                onEdit(id);
            }

            if (btn.classList.contains('btn-delete')) {
                onDelete(id);
            }
        });
    }

}