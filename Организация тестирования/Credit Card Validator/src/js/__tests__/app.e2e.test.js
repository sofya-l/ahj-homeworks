/**
 * @jest-environment node
 */

import puppeteer from 'puppeteer';

describe('Проверка виджета в браузере', () => {
    let browser;
    let page;

    beforeAll(async () => {
        browser = await puppeteer.launch({
            headless: true,
        });
    });

    beforeEach(async () => {
        page = await browser.newPage();
        await page.goto('http://localhost:8080/');
    });

    afterEach(async () => {
        await page.close();
    });

    afterAll(async () => {
        if (browser) {
            await browser.close();
        }
    });

    test('проверяет валидный номер при нажатии на кнопку', async () => {
        await page.type('.card-input', '4111111111111111');
        await page.click('.validate-btn');

        const message = await page.$eval(
            '.validation-message',
            (element) => element.textContent,
        );

        expect(message).toBe('Карта системы visa валидна');

        const activeSystem = await page.$eval(
            '.payment-system.is-active',
            (element) => element.dataset.system,
        );

        expect(activeSystem).toBe('visa');
    });

    test('проверяет невалидный номер при нажатии Enter', async () => {
        await page.type('.card-input', '4111111111111112');
        await page.keyboard.press('Enter');

        const message = await page.$eval(
            '.validation-message',
            (element) => element.textContent,
        );

        expect(message).toBe('Карта не валидна');

        const activeLogo = await page.$('.payment-system.is-active');

        expect(activeLogo).toBeNull();
    });
});