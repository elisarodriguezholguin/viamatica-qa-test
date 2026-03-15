import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    async navigate() {
        await this.page.goto('https://magento2demo.firebearstudio.com/admin/');
    }

    async login(user: string, pass: string) {
        // Selectores comunes de Magento Admin
        await this.page.fill('#username', user);
        await this.page.fill('#login', pass);
        await this.page.click('.action-login');
    }

    async verifyAccess() {
        // Requisito: Verificar acceso a la cinta de opciones del usuario
        const userMenu = this.page.locator('.admin-user-account-text');
        await expect(userMenu).toBeVisible();
    }
}