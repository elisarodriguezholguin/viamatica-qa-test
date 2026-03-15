import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CustomerPage } from '../pages/CustomerPage';
import { ProductPage } from '../pages/ProductPage';
import { JobsPage } from '../pages/JobsPage';
// 1. IMPORTACIÓN CLAVE: Esto trae tus datos del JSON
import * as testDataRaw from '../data/testData.json';

test.describe('Evaluación E2E Automatizada - Perfil QA', () => {

    test('Flujo E2E Obligatorio: Login, Jobs, Customer y Catalog', async ({ page }) => {
        // Convertimos los datos a tipo 'any' para evitar errores de TypeScript
        const data: any = testDataRaw;

        // Inicialización de Page Objects (Patrón de diseño)
        const loginPage = new LoginPage(page);
        const customerPage = new CustomerPage(page);
        const productPage = new ProductPage(page);
        const jobsPage = new JobsPage(page);

        // --- 1. INICIO DE SESIÓN ---
        await loginPage.navigate();
        await loginPage.login('admin', 'password123'); 
        await loginPage.verifyAccess();

        // --- 2. JOBS ---
        await jobsPage.goToJobs();
        await jobsPage.addJob('QA Engineer Viamatica');
        await jobsPage.editJob('QA Automation Engineer');
        await jobsPage.deleteUser();

        // --- 3. CUSTOMER (Creación y validación de Prefijo/Sufijo) ---
        await customerPage.goToCustomerCreation();
        await customerPage.createCustomer(data.customer); // Usamos 'data'
        await customerPage.validatePrefixSuffix(data.customer.prefix, data.customer.suffix);

        // --- 4. CATALOG - PRODUCTS (Creación y Multimedia) ---
        await productPage.goToCatalog();
        await productPage.createProduct(
            data.product.name, 
            data.product.sku, 
            data.product.price
        );
        
        // 2. CORRECCIÓN AQUÍ: Usamos 'image' que contiene "producto.png"
        await productPage.uploadImage(data.product.image);
        await productPage.saveProduct();
    });
});