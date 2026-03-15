*`Informe de Defectos e Incidencias`*

## 1. Incidencias Encontradas (Bugs)

### Defecto #1: Indisponibilidad Crítica del Entorno
- **ID:** BUG-001 | **Severidad:** Crítica (Bloqueante)
- **Descripción:** 
El servidor `https://magento2demo.firebearstudio.com/` presenta un error de conexión (504/Connection Refused), impidiendo la ejecución del flujo E2E.
- **Acción tomada:** Se procedió a estructurar el código basado en la lógica de negocio y arquitectura POM, quedando listo para ejecución inmediata tras el restablecimiento del servicio.

## 2. Sugerencias de Mejora
- **UX/UI:** Implementar máscaras de entrada y validaciones en tiempo real para los campos de Clientes (Prefix/Suffix).
- **Infraestructura:** Disponer de un entorno de pruebas espejo para evitar bloqueos en el proceso de QA Automation.

## 3. Alcance a Futuro
- **CI/CD:** Integrar estos tests en un flujo de GitHub Actions para ejecución en cada commit.
- **Performance:** Realizar pruebas de carga en el módulo de carga de productos multimedia para asegurar la estabilidad del servidor.

## 4. Madurez de la Calidad
La madurez se califica como **En Proceso**. El software cuenta con una base sólida de automatización, pero requiere mayor estabilidad en el entorno de pruebas para garantizar la confiabilidad de los resultados.