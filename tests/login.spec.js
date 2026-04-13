const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC-01 : Connexion réussie (POM)', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin@test.com', '1234');

    const message = await loginPage.getMessage();

    expect(message).toContain('Connexion réussie');

    const color = await loginPage.getColor();
    expect(color).toBe('rgb(0, 128, 0)');
});

test('TC-02 : Échec connexion (POM)', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin@test.com', 'wrong');

    const message = await loginPage.getMessage();

    expect(message).toContain('incorrect');

    const color = await loginPage.getColor();
    expect(color).toBe('rgb(255, 0, 0)');
});