export default function validateCard(number) {

    if(typeof number !== 'string' || !/^\d+$/.test(number) || number.length < 13 || number.length > 19) return false;

    const remainder = (number.length - 1) % 2;
    let sum = 0;
    for(let i = number.length - 1; i >= 0; i--) {
        let digit = Number(number[i]);
        if(i % 2 !== remainder) {
            digit = digit * 2;
            if(digit > 9) {
                digit = digit - 9;
            }
        }
        sum += digit;
    }

    return sum % 10 === 0;
}