# Automatización E2E - Prueba Técnica Viamática

## Resumen del Proyecto
Este repositorio contiene la automatización del flujo de negocio para el entorno administrativo de Magento 2, utilizando **Playwright** con **TypeScript**. Se ha implementado el patrón de diseño **Page Object Model (POM)** para asegurar la mantenibilidad y escalabilidad del código.

## Estructura del Proyecto
- `pages/`: Clases con la lógica de interacción (POM).
- `tests/`: Scripts de prueba (viamatica.spec.ts).
- `data/`: Archivos JSON con la data de prueba (Manejo de archivos).
- `assets/`: Recursos multimedia para carga en el sistema.

## Requisitos Previos
- Node.js (v18 o superior)
- Navegadores de Playwright instalados

## Instalación y Ejecución
1. Instalar dependencias:
   ```bash
   npm install

## Ejecutar las pruebas 
npx playwright test

## INICIAR VISUALIZAR reporte de resultados
npx playwright show-report