# Blog API - Express + MySQL

API REST desarrollada con Node.js, Express y MySQL para la gestión de autores y posts de un blog.

## Tecnologías utilizadas

- Node.js
- Express.js
- MySQL
- Thunder Client

---

# Instalación

Ejecutar en terminal:

```bash
npm install
```

---

# Configuración de base de datos

Importar el archivo:

```bash
database.sql
```

Este archivo crea:

- Base de datos `blog_db`
- Tabla `autores`
- Tabla `posts`

---

# Ejecutar proyecto

Iniciar servidor:

```bash
npm run dev
```

Servidor disponible en:

```bash
http://localhost:3000
```

---

# Endpoints API

## Autores

### Obtener todos los autores

```http
GET /api/autores
```

### Crear nuevo autor

```http
POST /api/autores
```

### Obtener posts de un autor

```http
GET /api/autores/:id/posts
```

---

## Posts

### Obtener todos los posts

```http
GET /api/posts
```

### Crear nuevo post

```http
POST /api/posts
```

---

# Funcionalidades implementadas

- Creación de API REST con ExpressJS
- Conexión a MySQL
- Relación entre tablas mediante clave foránea
- Recuperación de posts junto a datos del autor
- Creación de autores
- Creación de posts
- Recuperación de posts por autor

---

# Autor

Proyecto desarrollado por Fran para la actividad de Diseño de API con base de datos MySQL.
