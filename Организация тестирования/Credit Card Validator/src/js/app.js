import validateCard from "./validateCard.js";
import detectPaymentSystem from './detectPaymentSystem.js';

const number = document.querySelector('.card-input');
const cardForm = document.querySelector('.card-form');
const validMes = document.querySelector('.validation-message');
const logos = document.querySelectorAll('.payment-system');

cardForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isValid = validateCard(number.value);
    const system = detectPaymentSystem(number.value);

    if(isValid === true && system) {
        validMes.textContent = `Карта системы ${system} валидна`;
    } else if(isValid === true && !system) {
        validMes.textContent = `Карта валидна`;
    } else {
        validMes.textContent = `Карта не валидна`;
    }

    logos.forEach((logo) => {
        logo.classList.toggle(
            'is-active',
            isValid && logo.dataset.system === system
        );
    });
})


