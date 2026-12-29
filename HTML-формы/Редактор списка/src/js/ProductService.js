export default class ProductService {
    constructor() {
        this.products = [];
        this.idNew = 1;
    }

    getProducts() {
        return this.products;
    }

    getProductById(id) {
        return this.products.find(p => p.id === id);
    }

    add(name, price) {
        const productNew = {id: this.idNew, name: name.trim(), price: Number(price) };
        this.idNew++;
        this.products.push(productNew);
    }

    update(id, name, price) {
        const product = this.getProductById(id);
        if(!product) return;
        product.name = name.trim();
        product.price = Number(price);
    }

    delete(id) {
        this. products = this.products.filter(p => p.id !== id);
    }

    validate(name, price) {
        const errors ={};
        if(name.trim() === '') {
            errors.name = 'Нельзя добавить товар без имени';
        } 

        const priceNum = Number(price);

        if (!Number.isFinite(priceNum) || priceNum <= 0) {
            errors.price = 'Стоимость должна быть положительным числом';
        }

        return errors;
    }
}