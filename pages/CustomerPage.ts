import { Page, expect } from '@playwright/test';

export class CustomerPage {
    constructor(private page: Page) {}

    async goToCustomerCreation() {
        // Navegamos a la sección de clientes (ruta estándar de Magento Admin)
        await this.page.goto('https://magento2demo.firebearstudio.com/admin/customer/index/');
        await this.page.click('#add'); // Botón de "Add New Customer"
    }

    async createCustomer(data: any) {
        await this.page.fill('input[name="customer[prefix]"]', data.prefix);
        await this.page.fill('input[name="customer[firstname]"]', data.firstName);
        await this.page.fill('input[name="customer[lastname]"]', data.lastName);
        await this.page.fill('input[name="customer[suffix]"]', data.suffix);
        await this.page.fill('input[name="customer[email]"]', data.email);
        // Guardar
        await this.page.click('#save');
    }

    async validatePrefixSuffix(prefix: string, suffix: string) {
        // Validamos que aparezcan en la pantalla
        await expect(this.page.locator('body')).toContainText(prefix);
        await expect(this.page.locator('body')).toContainText(suffix);
    }
}