# Gestinity 4.0 — Frontend

SPA web y base de aplicación móvil híbrida para el ERP **Gestinity**.

Este repositorio contiene una aplicación **Angular + Ionic** orientada a escenarios típicos de ERP (interfaces densas, formularios complejos, multi-tenancy) y preparada para evolucionar a apps nativas iOS/Android con **Capacitor** reutilizando la misma base de código.

---

## 1) Stack tecnológico

> Nota sobre versiones: este proyecto de prueba utiliza **Angular 20**, asegurando el uso de las versiones más recientes y correctas para el andamiaje del frontend.

- **Angular 20** – Framework principal (arquitectura modular, DI, routing, formularios reactivos, tooling).
- **Ionic** – UI adaptativa, navegación móvil-first y base de integración móvil.
- **PrimeNG** – Componentes “enterprise” para backoffice (tablas complejas, filtros, diálogos, etc.).
- **Capacitor** – Empaquetado nativo iOS/Android sin duplicar lógica.
- **Cypress** – Pruebas E2E de flujos críticos.
- **ESLint + Prettier + Husky** – Calidad y consistencia de código (Prettier/Husky pueden integrarse según el plan del proyecto).
- **Sentry** – Monitorización de errores en runtime (integración según planificación del proyecto).

---

## 2) Justificación de la arquitectura

### Angular + Ionic: una base de código, dos targets
- **Web (SPA)**: Angular aporta un framework sólido para aplicaciones grandes (routing avanzado, modularidad, tooling, testing).
- **Móvil**: Ionic ofrece componentes adaptativos y patrones de navegación mobile-first.
- Con este enfoque se mantiene **una sola lógica de negocio** y una sola capa de UI, habilitando desarrollo en paralelo y reducción de coste de mantenimiento.

### PrimeNG: UI “ERP-grade”
Ionic cubre muy bien la experiencia móvil y UI general, pero un ERP necesita UI densa para escritorio:
- Tablas con paginación, ordenación multi-columna, filtros por columna/globales.
- Formularios y componentes ricos para backoffice.

**PrimeNG** complementa Ionic en este punto, manteniendo una experiencia profesional en escritorio sin renunciar a la adaptabilidad (scroll, layouts responsivos, etc.).

### Capacitor: evolución a nativo sin reescritura
Capacitor permite empaquetar la misma app web en un contenedor nativo y añadir capacidades del dispositivo (plugins) cuando llegue la fase móvil.

---

## 3) Estructura del proyecto

Estructura general (resumen):

- `src/app/core/` – Servicios “singleton”, modelos, interceptores, utilidades transversales.
- `src/app/shared/` – Componentes/pipes/directivas reutilizables (cuando aplique).
- `src/app/<feature>/` o `src/app/modules/<feature>/` – Módulos funcionales con lazy loading.

### Módulos funcionales (ejemplo)
- **auth**: autenticación, sesión, refresh token.
- **clientes**: gestión de clientes (listado, CRUD, búsquedas).
- **productos**: catálogo, stocks, precios.
- **ventas**: pedidos, albaranes, facturación.

> En este repo existe una POC del módulo **Clientes** para validar PrimeNG + Ionic + lazy loading. Esta POC incluye lo siguiente para dar mayor credibilidad a la prueba técnica realizada:
> - Tabla PrimeNG con paginación, ordenación y filtros.
> - Formulario reactivo con validaciones.
> - Servicio mock.
> - Test Cypress E2E.

---

## 4) Configuración de entornos

Angular utiliza `src/environments/` con reemplazos en build:

- `environment.ts` (development)
- `environment.prod.ts` (production)

Variables típicas (orientativas, a completar en el proyecto):
- `apiUrl`: URL base del backend.
- `tenantPattern`: estrategia para resolver tenant (p.ej. subdominio).
- `sentryDsn`: DSN de Sentry para observabilidad.

### Proxy para desarrollo local
Si el proyecto requiere evitar CORS en desarrollo, se recomienda usar un `proxy.conf.json` y arrancar con:

```bash
npx ionic serve --proxy-config proxy.conf.json
```

---

## 5) Instalación y ejecución

### Requisitos previos
- Node.js **20+**
- npm
- (Opcional) Ionic CLI global: `npm i -g @ionic/cli`

### Instalar dependencias

```bash
npm install
```

### Ejecutar en web (desarrollo)

```bash
npx ionic serve
```

### Build de producción

```bash
npm run build
```

### Lint

```bash
npm run lint
```

### Tests

Unitarios (si aplica):

```bash
npm run test
```

E2E (Cypress):

```bash
npm run cypress:run
```

---

## 6) Adaptación a móvil con Capacitor

La estrategia del proyecto es evolucionar a móvil con Capacitor cuando el roadmap lo indique (p.ej. **Sprint 9**).

### Flujo de trabajo

```bash
npm run sync
```

Esto ejecuta:
- `ionic build` (genera `www/`)
- `npx cap sync` (copia assets y sincroniza plugins)

Abrir el proyecto nativo:

```bash
npx cap open android
npx cap open ios
```

> iOS requiere macOS + Xcode.

### Live Reload (opcional)
Para apuntar a un servidor de desarrollo desde el contenedor nativo, se puede configurar `server.url` en `capacitor.config.ts`.
En este repo se soporta por variable de entorno:

```bash
# PowerShell
setx CAP_SERVER_URL http://TU_IP:8100
```

---

## 7) Integración con el backend

El backend del ecosistema Gestinity se desarrolla en **Laravel 12** y expone un contrato **OpenAPI**.

Patrones esperados en frontend:
- **Interceptor JWT** para adjuntar `Authorization: Bearer <token>`.
- `TenantService` para resolver el tenant (multi-tenancy por subdominio u otro mecanismo acordado).

---

## 8) Directrices de desarrollo (Definition of Done - Frontend)

- `npm run lint` sin errores.
- Pruebas (cuando aplique): unitarias y/o E2E por flujo.
- Un spec E2E (Cypress) por user journey relevante.
- Pull Request revisada y aprobada por el equipo (UNIFEMA) + criterios de calidad acordados.

---


## 9) Enlaces útiles

- Angular: https://angular.dev/
- Ionic: https://ionicframework.com/docs
- PrimeNG: https://primeng.org/
- Capacitor: https://capacitorjs.com/docs
- Cypress: https://docs.cypress.io/


