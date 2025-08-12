
# Gestión de Personal - FrontEnd

Este repositorio contiene el front-end del proyecto Sistema de Gestión de Personal. La aplicación Sistema de Gestión de Personal proporciona herramientas para administrar eficientemente la información del personal médico, facilitando tareas como la asignación de turnos, el seguimiento de la capacitación del personal y la gestión de certificados.



## Instrucciones de instalación

Pasos para instalar y ejecutar la aplicación en entorno local:

### Requisitos previos
Asegúrarse de tener instalados los siguientes elementos:

- Node.js: Plataforma para ejecutar aplicaciones JavaScript en el servidor.
- npm: Gestor de paquetes para JavaScript.

#### 1. Clonar repositorio

```bash
  git clone https://github.com/Hospital-General-de-Medellin/gestion-personal-frontend.git
  cd gestion-personal-frontend
```
#### 2. instalación de dependencias

```bash
  npm install
```
#### 3. Configurar variables de entorno

Configurar las siguientes variables de entorno en el archivo .env

`NEXTAUTH_SECRET`
`API_URL`
`AUTH_SECRET`
#### 4. Iniciar aplicación
```bash
  npm run dev
```
    
## Documentación

[Documentación](https://hgmese-my.sharepoint.com/shared?id=%2Fpersonal%2Fcocreacion2%5Fhgm%5Fgov%5Fco%2FDocuments%2FDocumentaci%C3%B3n%5Fproyecto%2FDocumentaci%C3%B3n%2FDocumentaci%C3%B3n%202024&listurl=%2Fpersonal%2Fcocreacion2%5Fhgm%5Fgov%5Fco%2FDocuments)


## Tests

Para correr los test end-to-end con playwright

```bash
  npm run test
```
