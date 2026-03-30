# Gestinity 4.0 — Demo Clientes (POC)

Esta prueba de concepto valida la base tecnológica **Angular + Ionic + PrimeNG + Capacitor** con un módulo funcional de **Clientes** (listado + formulario) usando un **servicio mock** sin backend.

## Ejecutar en web

- Instalar dependencias:
  - `npm install`
- Levantar en modo desarrollo:
  - `ionic serve`
  - (Si no tienes Ionic CLI global) `npx ionic serve`
- Abrir el módulo:
  - `http://localhost:8100/clientes`

## Módulo Clientes

- Ruta: `/clientes` (lazy loading)
- Listado:
  - PrimeNG DataTable (`p-table`) con paginación, ordenación, filtros y acciones editar/eliminar.
- Formulario:
  - Angular Reactive Forms con validaciones básicas (nombre obligatorio, NIF español, email, teléfono opcional).

## Mock de datos

El mock está en:
- `src/app/core/services/mock-clientes.service.ts`

Expone:
- `getClientes()`, `getCliente(id)`, `createCliente(data)`, `updateCliente(id, data)`, `deleteCliente(id)`

Notas:
- Devuelve al menos 20 registros.
- Simula red con `delay(500)`.

## Capacitor (Android / iOS)

El output web se genera en `www/` (ver `angular.json`), por eso Capacitor está configurado con `webDir: 'www'` en `capacitor.config.ts`.

- Build + sync (web → nativo):
  - `npm run sync`

- Android:
  - `npx cap open android`

- iOS (requiere macOS + Xcode):
  - `npx cap open ios`

### Probar con URL de desarrollo (opcional)

Si quieres que la app nativa apunte a un servidor de desarrollo (Live Reload), puedes exportar:
- Windows PowerShell: `setx CAP_SERVER_URL http://TU_IP:8100`

Luego:
- `npm run sync`

## Capturas

Añadir capturas (pendiente) de:
- Listado con filtros en web.
- Formulario de creación/edición.
- Ejecución en emulador Android/iOS.

## E2E (Cypress)

- Con la app levantada (`ionic serve`), ejecutar:
  - `npm run cypress:run`

Spec:
- `cypress/e2e/clientes.cy.ts`
