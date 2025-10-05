# API REST Node.js + MySQL (solo Stored Procedures)

Esta API expone un CRUD sobre la tabla `cliente` usando **exclusivamente Stored Procedures**.
Incluye scripts para crear la base de datos, la tabla y los SPs en MySQL.

## Requisitos
- Node.js >= 18
- MySQL Server (8.x recomendado)
- Cliente MySQL (`mysql` o Workbench)

## 1) Crear Base de Datos, Tabla y SPs

1. Abre tu cliente MySQL y ejecuta en este orden:

   - `sql/01_create_database.sql`
   - `sql/02_create_table_and_sps.sql`

> Si prefieres terminal (ajusta credenciales):
```bash
# Linux/Mac
mysql -h 127.0.0.1 -P 3306 -u root -p < sql/01_create_database.sql
mysql -h 127.0.0.1 -P 3306 -u root -p apidemo < sql/02_create_table_and_sps.sql

# Windows (PowerShell/CMD es igual, te pedirá la contraseña)
mysql -h 127.0.0.1 -P 3306 -u root -p < sql\01_create_database.sql
mysql -h 127.0.0.1 -P 3306 -u root -p apidemo < sql\02_create_table_and_sps.sql
```

## 2) Configurar la API
Copia `.env.example` a `.env` y edita las variables:
```
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=TuPasswordFuerteAqui
DB_DATABASE=apidemo
DB_CONNECTION_LIMIT=10
```

## 3) Instalar dependencias y ejecutar
```bash
npm install
npm run dev     # modo desarrollo con nodemon
# ó
npm start       # modo producción
```

La API escuchará en `http://localhost:3000`

## Endpoints

**Base URL**: `/api/clientes`

- `GET /api/clientes` → Lista todos
- `GET /api/clientes/:id` → Obtiene por Id
- `POST /api/clientes` → Crea cliente  
  Body JSON: `{ "nombre": "Texto", "email": "correo@dominio.com" }`
- `PUT /api/clientes/:id` → Actualiza cliente  
  Body JSON: `{ "nombre": "Texto", "email": "correo@dominio.com" }`
- `DELETE /api/clientes/:id` → Elimina cliente

> **Importante**: La API **no** ejecuta sentencias dinámicas, solo llama a Stored Procedures definidos en `sql/02_create_table_and_sps.sql`.

## Notas
- Se valida `email` único. Si se intenta duplicar, se responde **409**.
- Manejo de errores con códigos HTTP apropiados.
- Puedes ampliar campos y SPs sin tocar la lógica base.
