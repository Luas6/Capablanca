# ClubCapablancaSalamanca

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.0.4.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Noticias por correo

El despliegue ejecuta `npm run prepare:pages -- dist` después de compilar. Genera `feed.xml` y un `index.html` para Actualidad y para cada crónica, de modo que sus enlaces funcionan al abrirlos directamente. El RSS se genera desde `NoticiasService`: no hay que actualizar otra lista. Cada noticia nueva debe recibir un `id` numérico nuevo; conserva ese `id` si corriges la noticia para no generar otro aviso.

La variable de repositorio `SUBSCRIPTION_FORM_URL` acepta la URL pública `/exec` de Apps Script. Si está vacía, la web publica el RSS pero no muestra el botón de suscripción. No guarda correos ni credenciales de Google. Con una compilación local con `--base-href /Capablanca/` se puede ejecutar `npm run prepare:pages` para generar los archivos en `dist/club-capablanca-salamanca`.

Prueba del proceso: `node --test scripts/preparar-pages.test.cjs`.

Para autorizar y desplegar el formulario de Gmail, sigue la [guía de Apps Script](../suscripciones-google/README.md). Primero publica la web sin configurar el formulario: la inicialización de Apps Script necesita que el RSS público ya responda.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
