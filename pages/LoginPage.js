class LoginPage {
    constructor(page) {
        this.page = page;

        this.emailInput = '#email';
        this.passwordInput = '#password';
        this.submitButton = 'button[type="submit"]';
        this.message = '#message';
    }

    async goto() {
        await this.page.goto('file:///C:/Users/lisas/Desktop/tp-playwright/index.html');
    }

    async login(email, password) {
        await this.page.fill(this.emailInput, email);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.submitButton);
    }

    async getMessage() {
        return await this.page.textContent(this.message);
    }

    async getColor() {
        return await this.page.locator(this.message).evaluate(el => getComputedStyle(el).color);
    }
}

module.exports = { LoginPage };