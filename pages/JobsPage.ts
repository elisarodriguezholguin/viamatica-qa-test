import { Page, expect } from '@playwright/test';

export class JobsPage {
    constructor(private page: Page) {}

    async goToJobs() {
        // Esta ruta es un ejemplo, ajústala si el menú de Jobs tiene otra URL en el PDF
        await this.page.goto('https://magento2demo.firebearstudio.com/admin/jobs/');
    }

    async addJob(jobName: string) {
        await this.page.click('button:has-text("Add New Job")');
        await this.page.fill('input[name="job_title"]', jobName);
        await this.page.click('#save-job');
    }

    async editJob(newName: string) {
        // Hacemos clic en el primer registro de la tabla para editar
        await this.page.click('.action-edit'); 
        await this.page.fill('input[name="job_title"]', newName);
        await this.page.click('#save-job');
    }

    async deleteUser() {
        // El requerimiento pide "Eliminar usuario" dentro de la sección Jobs
        // Usualmente es un botón de acción en la grilla
        await this.page.click('.action-delete');
        await this.page.click('button.action-accept'); // Confirmar en el modal de Magento
    }
}