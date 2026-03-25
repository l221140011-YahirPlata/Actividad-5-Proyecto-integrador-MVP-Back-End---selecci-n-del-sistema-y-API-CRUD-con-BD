# Práctica 5 — API RESTful CRUD con Express, Sequelize y PostgreSQL (Docker)

API REST para gestión de **Productos**, construida con Node.js + Express, conectada a PostgreSQL 15 mediante Sequelize y ejecutada con Docker.

---

## 🗂️ Estructura del proyecto

```
practica5proyectocrud/
├── src/
│   ├── app.js                        # Punto de entrada
│   ├── config/
│   │   └── database.js               # Conexión Sequelize + PostgreSQL
│   ├── models/
│   │   └── Producto.js               # Modelo del recurso
│   ├── controllers/
│   │   └── productoController.js     # Lógica de cada endpoint
│   ├── routes/
│   │   └── productoRoutes.js         # Definición de rutas
│   └── middlewares/
│       └── validarProducto.js        # Validaciones y manejo de errores
├── docker-compose.yml                # Contenedor PostgreSQL 15
├── .env.example                      # Plantilla de variables de entorno
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Requisitos previos

- Node.js v18 o superior
- Docker Desktop instalado y corriendo
- Imagen `postgres:15` (se descarga automáticamente con docker-compose)

---

## 🚀 Instalación y ejecución

### 1. Clona el repositorio
```bash
git clone <URL_DEL_REPOSITORIO>
cd practica5proyectocrud
```

### 2. Configura las variables de entorno
```bash
cp .env.example .env
```

El `.env` ya viene listo para Docker local:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=practica5db
DB_USER=admin
DB_PASSWORD=admin123
DB_SSL=false
```

### 3. Levanta el contenedor de PostgreSQL
```bash
docker-compose up -d
```

Verifica que esté corriendo:
```bash
docker ps
```
Debes ver `practica5_postgres` con estado `Up`.

### 4. Instala dependencias de Node
```bash
npm install
```

### 5. Ejecuta el servidor
```bash
npm run dev
```

Verás en consola:
```
✅ Conexión a PostgreSQL establecida correctamente.
✅ Modelos sincronizados con la base de datos.
🚀 Servidor corriendo en http://localhost:3000
```

> Sequelize crea la tabla `productos` automáticamente. No necesitas ejecutar SQL.

---

## 🛑 Detener el contenedor

```bash
docker-compose down        # detiene y conserva datos
docker-compose down -v     # detiene y borra los datos
```

---

## 📦 Modelo — Producto

| Campo       | Tipo          | Obligatorio | Default      | Validaciones     |
|-------------|---------------|-------------|--------------|------------------|
| id          | INTEGER       | —           | autoincrement| PK               |
| nombre      | STRING(100)   | ✅          | —            | 2–100 caracteres |
| descripcion | TEXT          | ✅          | —            | No vacío         |
| precio      | DECIMAL(10,2) | ✅          | —            | ≥ 0              |
| stock       | INTEGER       | ✅          | 0            | ≥ 0, entero      |
| categoria   | STRING(60)    | ✅          | —            | No vacío         |
| marca       | STRING(60)    | ✅          | —            | No vacío         |
| disponible  | BOOLEAN       | ✅          | true         | —                |
| createdAt   | DATE          | —           | automático   | timestamps       |
| updatedAt   | DATE          | —           | automático   | timestamps       |

---

## 🔌 Endpoints

| Método | Ruta           | Descripción                  |
|--------|----------------|------------------------------|
| GET    | /productos     | Listar todos los productos   |
| GET    | /productos/:id | Obtener un producto por ID   |
| POST   | /productos     | Crear un nuevo producto      |
| PUT    | /productos/:id | Actualizar producto completo |
| PATCH  | /productos/:id | Actualización parcial        |
| DELETE | /productos/:id | Eliminar un producto         |

---

## 🧪 Ejemplos de body (Postman / Thunder Client)

### POST /productos
```json
{
  "nombre": "Laptop Gamer Pro",
  "descripcion": "Laptop con RTX 4070 y 32GB RAM",
  "precio": 25999.99,
  "stock": 10,
  "categoria": "Computadoras",
  "marca": "ASUS",
  "disponible": true
}
```

### PATCH /productos/:id
```json
{
  "stock": 20,
  "disponible": false
}
```

---

## 🌐 Variables de entorno

| Variable    | Descripción              | Default     |
|-------------|--------------------------|-------------|
| PORT        | Puerto del servidor      | 3000        |
| DB_HOST     | Host de PostgreSQL       | localhost   |
| DB_PORT     | Puerto de PostgreSQL     | 5432        |
| DB_NAME     | Nombre de la base        | practica5db |
| DB_USER     | Usuario de PostgreSQL    | admin       |
| DB_PASSWORD | Contraseña               | admin123    |
| DB_SSL      | SSL (false = local)      | false       |
