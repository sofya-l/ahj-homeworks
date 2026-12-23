import detectPaymentSystem from '../detectPaymentSystem.js';

describe('Определение платёжной системы', () => {
    test.each([
        ['4111111111111111', 'visa'],
        ['5555555555554444', 'mastercard'],
        ['378282246310005', 'amex'],
        ['6011111111111117', 'discover'],
        ['3530111333300000', 'jcb'],
        ['2200000000000004', 'mir'],
    ])('для номера %s определяется система %s', (number, expected) => {
        expect(detectPaymentSystem(number)).toBe(expected);
    });

    test.each([
        ['2221000000000000', 'mastercard'],
        ['2720000000000000', 'mastercard'],
        ['2200000000000000', 'mir'],
        ['2204000000000000', 'mir'],
        ['3528000000000000', 'jcb'],
        ['3589000000000000', 'jcb'],
    ])('граничный префикс %s определяется как %s', (number, expected) => {
        expect(detectPaymentSystem(number)).toBe(expected);
    });

    test('для неизвестного префикса возвращается null', () => {
        expect(detectPaymentSystem('9000000000000000')).toBeNull();
    });
});