# Mi Proyecto — Oasis System (Ionic 8 + Angular Standalone)

App mobile-first con estilo **glassmorphism**. Ionic 8 + Angular Standalone. Identidad visual **Oasis System**: #00BFA5 teal vibrante, fondos sólidos limpios, bordes suaves.

---

## Requisitos

- Node.js 18+
- npm 9+

## Instalación

```bash
npm install
npm install @emailjs/browser
```

## Desarrollo

```bash
npm start
```

Servidor en `http://localhost:8100` con hot-reload.

## Estructura

```
src/app/
  home/         # Hero section con avatar + botón "Comenzar"
  personal/     # Tarjetas en grid (datos personales)
  contacto/     # Formulario EmailJS con validaciones visuales
  app.component.*  # Shell + menú lateral ion-menu type="push"
  app.routes.ts    # Rutas standalone con lazy loading
src/theme/variables.scss  # Paleta Oasis
src/global.scss           # Utilidades glassmorphism
```

## Navegación

Menú lateral (ion-menu type="push") con 3 secciones:

| Sección               | Ruta       | Icono               |
|-----------------------|------------|---------------------|
| Inicio                | `/home`    | `grid`              |
| Información Personal  | `/personal`| `finger-print`      |
| Contacto              | `/contact` | `paper-plane`       |

## Formulario de Contacto (EmailJS)

Usa **@emailjs/browser** para envío directo desde frontend. Parámetros:

- **Public Key**: `766PFBVqJL43Xn1qL`
- **Service ID**: `service_b25hybx`
- **Template ID**: `template_aioyb9f`

Flujo: `emailjs.init()` en constructor → `sendEmail()` valida con ReactiveForms → `emailjs.send()` → mensaje éxito/error. Con `OnPush`, se usa `cdr.markForCheck()` tras respuesta async.

Validaciones ReactiveForms: nombre (required + minlength 3), correo (required + email), mensaje (required + minlength 10).

El texto ingresado en los campos usa `#000000` (negro puro) para máxima legibilidad. En modo oscuro el fondo del input cambia a `#1E293B`, el texto a `#E2E8F0` y las labels a `--ion-color-step-300` (#CBD5E1).

## Paleta Oasis

| Variable                     | Valor       | Uso                    |
|------------------------------|-------------|------------------------|
| `--ion-color-primary`        | `#00BFA5`   | Principal (vibrante)   |
| `--ion-color-primary-shade`  | `#00A891`   | Sombra primary         |
| `--ion-color-primary-tint`   | `#00D6B9`   | Tono claro primary     |
| `--ion-color-secondary`      | `#00897B`   | Secundario (accesible) |
| `--ion-background-color`     | `#F8FAFC`   | Fondo general          |
| `--ion-item-background`      | `#ffffff`   | Fondo sólido (legible) |
| `--ion-text-color`           | `#1E293B`   | Texto principal        |

Los fondos de menú y tarjetas son sólidos (`#ffffff`) en vez de translúcidos, eliminando problemas de legibilidad y el efecto de "columna de diferente color" al abrir el menú en mobile. `#00BFA5` se usa en botones, acentos y header activo; `#00897B` (secundario) garantiza contraste AA en elementos decorativos de texto pequeño.

## Modo Oscuro

Toggle en el menú lateral (icono luna/sol) que aplica clase `.dark` al `<html>`. Persiste en `localStorage`. Usa `prefers-color-scheme` como fallback inicial.

| Variable light            | Dark mode                |
|---------------------------|--------------------------|
| `--ion-background-color`  | `#F8FAFC` → `#0F172A`   |
| `--ion-item-background`   | `#ffffff` → `#1E293B`   |
| `--ion-text-color`        | `#1E293B` → `#E2E8F0`   |
| `--ion-menu-background`   | `#ffffff` → `#0F172A`   |

Servicio `ThemeService` (`src/app/services/theme.service.ts`) maneja la lógica con signals. Menú, tarjetas glass, y header se adaptan automáticamente mediante CSS vars.

## Build producción

```bash
npm run build
```

Output en `www/`.

---

> Ionic 8 + Angular 20. Oasis System.
