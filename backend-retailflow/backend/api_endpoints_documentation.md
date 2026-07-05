# Documentación de Endpoints - RetailFlow API

Esta es la lista completa de endpoints disponibles en la API, junto con la descripción de lo que hace cada uno y ejemplos de cómo llenar el *Body* (payload) para las peticiones que lo requieren (POST y PUT).

> **Nota:** La URL base para todos los endpoints es `http://localhost:8080/api/v1`

---

## 🔒 Autenticación (`/auth`)

### 1. Registrar Cliente
- **Método:** `POST`
- **URL:** `/auth/register/cliente`
- **Descripción:** Registra un nuevo cliente en el sistema. La contraseña será encriptada automáticamente.
- **Body:**
  ```json
  {
    "nombre": "Juan Pérez",
    "telefono": "555-1234",
    "correo": "juan@example.com",
    "contraseña": "password123"
  }
  ```

### 2. Login Cliente
- **Método:** `POST`
- **URL:** `/auth/login/cliente`
- **Descripción:** Inicia sesión como cliente (normalmente devuelve un token JWT o datos de sesión).
- **Body:**
  ```json
  {
    "correo": "juan@example.com",
    "contraseña": "password123"
  }
  ```

### 3. Login Empleado
- **Método:** `POST`
- **URL:** `/auth/login/empleado`
- **Descripción:** Inicia sesión como empleado usando su correo electrónico.
- **Body:**
  ```json
  {
    "correo": "empleado@retailflow.com",
    "contraseña": "adminpassword"
  }
  ```

---

## 🏷️ Categorías (`/categorias`)

### 1. Listar Categorías
- **Método:** `GET`
- **URL:** `/categorias`
- **Descripción:** Obtiene una lista de todas las categorías activas.

### 2. Obtener Categoría por ID
- **Método:** `GET`
- **URL:** `/categorias/:id`
- **Descripción:** Obtiene los detalles de una categoría específica.

### 3. Crear Categoría
- **Método:** `POST`
- **URL:** `/categorias`
- **Descripción:** Crea una nueva categoría.
- **Body:**
  ```json
  {
    "nombre": "Electrónica"
  }
  ```

### 4. Actualizar Categoría
- **Método:** `PUT`
- **URL:** `/categorias/:id`
- **Descripción:** Actualiza los datos de una categoría.
- **Body:**
  ```json
  {
    "nombre": "Electrónica y Cómputo",
    "activo": true
  }
  ```

### 5. Eliminar Categoría
- **Método:** `DELETE`
- **URL:** `/categorias/:id`
- **Descripción:** Elimina (o desactiva) una categoría por su ID.

---

## 📦 Productos (`/productos`)

### 1. Listar Productos
- **Método:** `GET`
- **URL:** `/productos`
- **Descripción:** Obtiene todos los productos disponibles.

### 2. Obtener Producto por ID
- **Método:** `GET`
- **URL:** `/productos/:id`
- **Descripción:** Obtiene los detalles de un producto.

### 3. Crear Producto
- **Método:** `POST`
- **URL:** `/productos`
- **Descripción:** Registra un nuevo producto en el catálogo. Requiere el ID de una categoría existente.
- **Body:**
  ```json
  {
    "nombre": "Laptop Dell XPS",
    "precio": 1200.50,
    "stock": 10,
    "id_categoria": "60d5ec49f1b2c8b1f8e4b5a2"
  }
  ```

### 4. Actualizar Producto
- **Método:** `PUT`
- **URL:** `/productos/:id`
- **Descripción:** Actualiza la información de un producto.
- **Body:**
  ```json
  {
    "nombre": "Laptop Dell XPS 15",
    "precio": 1150.00,
    "stock": 15
  }
  ```

### 5. Eliminar Producto
- **Método:** `DELETE`
- **URL:** `/productos/:id`
- **Descripción:** Elimina un producto.

---

## 👥 Clientes (`/clientes`)

### 1. Listar Clientes
- **Método:** `GET`
- **URL:** `/clientes`
- **Descripción:** Obtiene todos los clientes registrados.

### 2. Obtener Cliente por ID
- **Método:** `GET`
- **URL:** `/clientes/:id`
- **Descripción:** Obtiene los detalles de un cliente.

### 3. Crear Cliente
- **Método:** `POST`
- **URL:** `/clientes`
- **Descripción:** (Similar al registro) Crea un cliente desde el panel de administración.
- **Body:**
  ```json
  {
    "nombre": "Ana Gómez",
    "telefono": "555-9876",
    "correo": "ana@example.com",
    "contraseña": "securepass"
  }
  ```

### 4. Actualizar Cliente
- **Método:** `PUT`
- **URL:** `/clientes/:id`
- **Descripción:** Modifica los datos de un cliente.
- **Body:**
  ```json
  {
    "nombre": "Ana Gómez",
    "telefono": "555-0000"
  }
  ```

### 5. Eliminar Cliente
- **Método:** `DELETE`
- **URL:** `/clientes/:id`
- **Descripción:** Elimina un cliente.

---

## 👨‍💼 Empleados (`/empleados`)

### 1. Listar / Obtener Empleado
- **GET** `/empleados` - Lista todos los empleados.
- **GET** `/empleados/:id` - Detalle de un empleado.

### 2. Crear Empleado
- **Método:** `POST`
- **URL:** `/empleados`
- **Body:**
  ```json
  {
    "nombre": "Carlos Vendedor",
    "cargo": "Vendedor Senior",
    "telefono": "555-1111",
    "correo": "carlos@retailflow.com",
    "contraseña": "password"
  }
  ```

### 3. Actualizar / Eliminar Empleado
- **PUT** `/empleados/:id` - Actualiza (mismos campos que el POST, sin contraseña obligatoria).
- **DELETE** `/empleados/:id` - Elimina un empleado.

---

## 💳 Métodos de Pago (`/metodospago`)

### 1. Listar / Obtener
- **GET** `/metodospago`
- **GET** `/metodospago/:id`

### 2. Crear Método de Pago
- **Método:** `POST`
- **URL:** `/metodospago`
- **Body:**
  ```json
  {
    "nombre": "Tarjeta de Crédito"
  }
  ```

### 3. Actualizar / Eliminar
- **PUT** `/metodospago/:id` - Actualiza el nombre.
- **DELETE** `/metodospago/:id` - Elimina el método de pago.

---

## 🛒 Ventas (`/ventas`)

### 1. Listar / Obtener
- **GET** `/ventas` - Historial de todas las ventas.
- **GET** `/ventas/:id` - Detalle de una venta.

### 2. Procesar Venta
- **Método:** `POST`
- **URL:** `/ventas`
- **Descripción:** Procesa una venta completa (cabecera y detalles). Se encarga de descontar el stock atómicamente.
- **Body:**
  ```json
  {
    "id_cliente": "60d5ec...",
    "id_empleado": "60d5ec...",
    "id_metodo": "60d5ec...",
    "detalles": [
      {
        "id_producto": "60d5ec...",
        "cantidad": 2,
        "precio_unitario": 1200.50
      }
    ]
  }
  ```

---

## 🏭 Proveedores (`/proveedores`)

### 1. Listar / Obtener
- **GET** `/proveedores`
- **GET** `/proveedores/:id`

### 2. Crear Proveedor
- **Método:** `POST`
- **URL:** `/proveedores`
- **Body:**
  ```json
  {
    "nombre": "Distribuidora Tech",
    "telefono": "555-5555",
    "correo": "contacto@distritech.com",
    "contraseña": "password"
  }
  ```

### 3. Actualizar / Eliminar
- **PUT** `/proveedores/:id`
- **DELETE** `/proveedores/:id`

---

## 📦 Compras (Abastecimiento) (`/compras`)

### 1. Listar / Obtener
- **GET** `/compras` - Historial de compras a proveedores.
- **GET** `/compras/:id` - Detalle de una compra.

### 2. Procesar Compra
- **Método:** `POST`
- **URL:** `/compras`
- **Descripción:** Registra una compra de abastecimiento e incrementa el stock de los productos correspondientes.
- **Body:**
  ```json
  {
    "id_proveedor": "60d5ec...",
    "detalles": [
      {
        "id_producto": "60d5ec...",
        "cantidad": 50,
        "precio_unitario": 900.00
      }
    ]
  }
  ```

---

## ⭐ Reseñas (`/resenas`)

### 1. Listar / Obtener
- **GET** `/resenas` - Obtiene las reseñas.
- **GET** `/resenas/:id`

### 2. Crear Reseña
- **Método:** `POST`
- **URL:** `/resenas`
- **Descripción:** Un cliente califica un producto.
- **Body:**
  ```json
  {
    "id_cliente": "60d5ec...",
    "id_producto": "60d5ec...",
    "calificacion": 5,
    "comentario": "Excelente producto, muy recomendado."
  }
  ```

### 3. Eliminar
- **DELETE** `/resenas/:id`

---

## 🔗 Producto-Proveedor (`/productoproveedor`)
*(Para relacionar qué proveedor vende qué producto)*

### 1. Listar
- **GET** `/productoproveedor`

### 2. Crear Relación
- **Método:** `POST`
- **URL:** `/productoproveedor`
- **Body:**
  ```json
  {
    "id_producto": "60d5ec...",
    "id_proveedor": "60d5ec..."
  }
  ```

### 3. Eliminar Relación
- **DELETE** `/productoproveedor/:id`
