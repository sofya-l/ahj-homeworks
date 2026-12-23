export default function detectPaymentSystem(number) {
    const prefix = Number(number.slice(0, 4));
    const prefix2 = Number(number.slice(0, 2));
    const prefix3 = Number(number.slice(0, 3));
    const prefix6 = Number(number.slice(0, 6));

    if(number.startsWith('4')) {
        return 'visa';
    } else if((prefix2 >= 51 && prefix2 <=55) || (prefix >= 2221 && prefix <=2720)) {
        return 'mastercard';
    } else if(prefix >= 2200 && prefix <=2204) {
        return 'mir';
    } else if(number.startsWith('34') || number.startsWith('37')) {
        return 'amex';
    } else if(number.startsWith('6011') || number.startsWith('65') || (prefix3 >= 644 && prefix3 <= 649) || (prefix6 >= 622126 && prefix6 <= 622925)) {
        return 'discover';
    } else if(prefix >= 3528 && prefix <= 3589) {
        return 'jcb';
    } else {
        return null;
    }
}