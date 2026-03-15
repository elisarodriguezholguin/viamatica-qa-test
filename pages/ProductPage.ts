import { Page, expect } from '@playwright/test';
import path from 'path';

export class ProductPage {
    constructor(private page: Page) {}

    async goToCatalog() {
        // Navega al listado de productos
        await this.page.goto('https://magento2demo.firebearstudio.com/admin/catalog/product/');
    }

    async createProduct(name: string, sku: string, price: string) {
        await this.page.click('#add_new_product-button'); // Botón naranja de "Add Product"
        await this.page.fill('input[name="product[name]"]', name);
        await this.page.fill('input[name="product[sku]"]', sku);
        await this.page.fill('input[name="product[price]"]', price);
    }

    async uploadImage(imageName: string) {
        // Requisito: Cargar multimedia
        // Buscamos el input de archivos. Magento suele usar 'input[type="file"]' o uno con nombre 'image'
        const filePath = path.resolve(__dirname, `../assets/${imageName}`);
        await this.page.setInputFiles('input.admin__control-file', filePath);
    }

    async saveProduct() {
        await this.page.click('#save-button');
        // Esperamos a que aparezca el mensaje de éxito
        await expect(this.page.locator('.message-success')).toBeVisible();
    }
}