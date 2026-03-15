
`Nota: Durante el desarrollo se detectó una caída persistente en el servidor demo (ERR_CONNECTION_REFUSED), la cual está documentada en el informe de defectos.`

### 2. `PLAN_DE_PRUEBAS.md`
Este archivo explica tu estrategia de testing (Hoja 2 del PDF).

```markdown
# Plan de Pruebas Analítico

## 1. Alcance de las Pruebas
El objetivo es validar el flujo completo de administración: Login, gestión de Jobs, creación de Clientes y Catalogación de productos con multimedia.

## 2. Técnica de Testing
- **Caja Negra:** Validación de requerimientos funcionales desde la interfaz de usuario.
- **Testing Basado en Datos (Data-Driven):** Uso de archivos JSON para parametrizar las pruebas.

## 3. Casos de Uso Automatizados

| ID | Caso de Prueba | Descripción | Resultado Esperado |
| :--- | :--- | :--- | :--- |
| *`TC-01`*| Autenticación | Login con usuario administrador y validación de dashboard. | Acceso concedido y menú visible. |
| *`TC-02`* | Flujo de Jobs | Creación, edición y eliminación de una posición. | Gestión exitosa del registro. |
| *`TC-03`*| Creación de Cliente | Registro con Prefijo y Sufijo. | Visualización correcta de atributos en pantalla. |
| *`TC-04`*| Registro de Producto | Creación de producto con carga de imagen. | Persistencia del producto y multimedia. |

## 4. Herramientas Utilizadas
- **Framework:** Playwright
- **Lenguaje:** TypeScript
- **Reporte:** HTML Playwright Reporter