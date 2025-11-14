PruebaTecnicaCarsales

BFF (.NET 8) + Frontend (Angular 18)
Proyecto que consume la API pública de Rick and Morty (https://rickandmortyapi.com/
) a través de un Backend-for-Frontend.

PruebaTecnicaCarsalesFrontEnd

Este proyecto fue generado utilizando Angular CLI
 versión 20.3.2.

Servidor de desarrollo

Para iniciar el servidor local de desarrollo, ejecuta:

ng serve


Una vez iniciado, abre tu navegador y navega a http://localhost:4200/.
La aplicación recargará automáticamente cada vez que modifiques un archivo fuente.

Generación de código (Scaffolding)

Angular CLI incluye herramientas de generación de código.
Para crear un nuevo componente, ejecuta:

ng generate component nombre-componente


Para ver la lista completa de esquemas disponibles (componentes, directivas, pipes, etc.):

ng generate --help

Construcción del proyecto

Para compilar el proyecto, ejecuta:

ng build


Esto generará los archivos compilados en el directorio dist/.
La compilación en modo producción optimiza el rendimiento y tamaño final de la aplicación.

Ejecución de pruebas unitarias

Para ejecutar las pruebas unitarias con Karma
:

ng test

Pruebas end-to-end (e2e)

Para ejecutar pruebas end-to-end:

ng e2e


Angular CLI no incluye un framework e2e por defecto, así que puedes elegir el que mejor se adapte a tus necesidades (Cypress, Playwright, etc.).

Estructura del repositorio

/PruebaTecnicaCarsalesBack → Backend .NET 8 (BFF)

/PruebaTecnicaCarsalesFrontEnd → Frontend Angular 18

Comunicación → Frontend ⇆ BFF ⇆ API Rick and Mort

