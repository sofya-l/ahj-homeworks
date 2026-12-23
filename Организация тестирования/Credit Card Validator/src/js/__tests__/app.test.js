/**
 * @jest-environment jsdom
 */

describe('Виджет проверки карты', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div class="payment-system" data-system="visa"></div>
            <div class="payment-system" data-system="mastercard"></div>

            <form class="card-form">
                <input class="card-input">
                <button class="validate-btn" type="submit">Проверить</button>
            </form>

            <p class="validation-message"></p>
        `;

        jest.resetModules();
        require('../app.js');
    });

    test.each([
        [
            '4111111111111111',
            'Карта системы visa валидна',
            'visa',
        ],
        [
            '5555555555554444',
            'Карта системы mastercard валидна',
            'mastercard',
        ],
        [
            '4111111111111112',
            'Карта не валидна',
            null,
        ],
    ])(
        'для номера %s показывает сообщение и нужный логотип',
        (number, expectedMessage, expectedSystem) => {
            const input = document.querySelector('.card-input');
            const form = document.querySelector('.card-form');
            const message = document.querySelector('.validation-message');

            input.value = number;
            form.dispatchEvent(new Event('submit', {
                bubbles: true,
                cancelable: true,
            }));

            expect(message.textContent).toBe(expectedMessage);

            const activeLogo = document.querySelector('.payment-system.is-active');

            if (expectedSystem) {
                expect(activeLogo).not.toBeNull();
                expect(activeLogo.dataset.system).toBe(expectedSystem);
            } else {
                expect(activeLogo).toBeNull();
            }
        },
    );

    test('убирает прежнюю подсветку после ввода невалидного номера', () => {
        const input = document.querySelector('.card-input');
        const form = document.querySelector('.card-form');

        input.value = '4111111111111111';
        form.dispatchEvent(new Event('submit', { cancelable: true }));

        expect(document.querySelector('.payment-system.is-active')).not.toBeNull();

        input.value = '4111111111111112';
        form.dispatchEvent(new Event('submit', { cancelable: true }));

        expect(document.querySelector('.payment-system.is-active')).toBeNull();
    });
});