# Users Management App

Aplicación web desarrollada con Node.js, Express y EJS para practicar el manejo de formularios, validación de datos y renderizado de vistas del lado del servidor.

## Características

- Crear usuarios mediante formularios HTML.
- Listar usuarios registrados.
- Buscar usuarios por ID.
- Buscar usuarios por nombre.
- Actualizar información de usuarios.
- Eliminar usuarios.
- Validación de formularios utilizando Express Validator.
- Saneamiento de datos antes de almacenarlos.
- Renderizado dinámico con EJS.

## Tecnologías utilizadas

- Node.js
- Express
- EJS
- Express Validator

## Estructura del proyecto

```text
project/
│
├── controllers/
├── routes/
├── views/
├── storages/
├── public/
├── app.js
└── package.json
```

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/sambiux/express-validator-forms
```

Entrar al directorio:

```bash
cd nombre-del-proyecto
```

Instalar dependencias:

```bash
npm install
```

Iniciar el servidor:

```bash
node app.js
```

El servidor estará disponible en:

```text
http://localhost:3000
```

## Funcionalidades implementadas

### Crear usuario

Permite registrar un nuevo usuario mediante un formulario.

Campos:

- Nombre
- Apellido
- Correo electrónico
- Edad(dato opcional)
- Biografía(dato opcional)

### Buscar usuario

Permite buscar usuarios por:

- Nombre

### Actualizar usuario

Permite modificar la información de un usuario existente.

### Eliminar usuario

Permite eliminar usuarios registrados.

## Validaciones

Se implementaron validaciones utilizando Express Validator para garantizar:

- Campos obligatorios.
- Formato correcto del correo electrónico.
- Valores válidos para la edad.
- Saneamiento de datos de entrada.

## Objetivo del proyecto

Este proyecto fue desarrollado como parte de la ruta de Node.js de The Odin Project para practicar:

- Arquitectura MVC básica.
- Rutas y controladores.
- Manejo de formularios.
- Validación y saneamiento de datos.
- Renderizado de vistas con EJS.
