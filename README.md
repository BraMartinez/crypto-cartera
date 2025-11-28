<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# 📘 Crytp Cartera — Instrucciones de Instalación y Uso

Este documento explica los pasos necesarios para ejecutar correctamente el proyecto en tu entorno local.

---

### ✔ Node.js
**Versión recomendada:** `>= 18.0.0`  

## 1. Clonar el repositorio

Descarga el proyecto en tu equipo:

```bash
git clone https://github.com/BraMartinez/crypto-cartera.git
```

Luego ingresa al directorio del proyecto:

```bash
cd crypto-cartera
```

---

## 2. Instalar dependencias

Ejecuta el siguiente comando para instalar todas las dependencias del proyecto:

```bash
npm install
```

---

## 3. Configurar archivo de entorno

En la raíz del proyecto encontrarás un archivo llamado:

```
.env.example
```

Debes **renombrarlo** a:

```
.env
```

Luego, ajusta las variables de entorno según tus necesidades.

---

## 4. Levantar la base de datos con Docker

**Requisito obligatorio:** Debes tener **Docker instalado** en tu PC, adicionalmente debe esar ejecutandose

```bash
docker compose up -d
```

Esto iniciará la base de datos configurada en el archivo `docker-compose.yml`.

---

## 5. Ejecutar seed de usuarios

Para insertar los usuarios de prueba, ejecuta:

```bash
npm run seed
```

Esto creará los siguientes usuarios por defecto:

| Rol       | Usuario    | Contraseña |
| --------- | ---------- | ---------- |
| Admin     | `admin`    | `admin123` |
| Read-Only | `readonly` | `read123`  |

---

## 6. Ejecutar el proyecto en modo desarrollo

Para iniciar la aplicación en modo desarrollo, ejecuta:

```bash
npm run start:dev
```

---

## 7. Endpoints disponibles

A continuación se describen los endpoints principales del proyecto:

### Autenticación

**POST → `http://localhost:3000/auth/login`**
Permite iniciar sesión enviando en el body:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Puedes probarlo en Postman o en cualquier cliente diseñado para realizar solicitudes HTTP, como Thunder Client, Insomnia o similares.

La respuesta incluirá un **token JWT**, necesario para acceder a los endpoints protegidos.

---

**POST → `http://localhost:3000/auth/register`**
Permite registrar un nuevo usuario. Debes enviar un body como:
```json
{
  "username": "nuevoUsuario",
  "password": "miPassword",
  "role": "admin | readonly"
}
```

Este endpoint también puede probarse en cualquier cliente HTTP.

---

### Recargas (todas requieren autenticación)

Todas las rutas relacionadas con recargas están protegidas y requieren enviar el token JWT obtenido en el login.

El token debe enviarse en los headers:

```
Authorization: Bearer <token>
```

**POST → `http://localhost:3000/recharges`**
Permite registrar una nueva recarga.

**GET → `http://localhost:3000/recharges`**
Obtiene la lista completa de recargas.

---

## 8. Pruebas Unitarias

En la terminal podras ejecutar: 

```bash
npm run test
```

## Colección Postman
```
https://brayan-mart-nez-986680.postman.co/workspace/Team-Workspace~ba914f8a-a549-4b99-8e6a-e8bf2d356019/collection/47865615-2c8fee2b-83b7-4d98-9e03-478c48afead3?action=share&creator=47865615&live=zmxnca1863
```
## ¡Listo!

La aplicación ya está lista para ser utilizada. Puedes comenzar a consumir los endpoints configurados en el proyecto.