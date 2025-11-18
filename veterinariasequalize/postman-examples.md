# API Veterinaria - Ejemplos para Postman

## Configuración Base
- **Base URL**: `http://localhost:3000`
- **Content-Type**: `application/json`

## 1. CLIENTES

### Obtener todos los clientes
```
GET http://localhost:3000/clientes
```

### Obtener un cliente por ID
```
GET http://localhost:3000/clientes/1
```

### Crear un nuevo cliente
```
POST http://localhost:3000/clientes
Content-Type: application/json

{
  "nombre": "Juan",
  "apellido": "Pérez",
  "telefono": "555-1234",
  "direccion": "Calle 123, Ciudad",
  "foto": "cliente1.jpg"
}
```

### Actualizar un cliente
```
PUT http://localhost:3000/clientes/1
Content-Type: application/json

{
  "nombre": "Juan Carlos",
  "apellido": "Pérez García",
  "telefono": "555-5678",
  "direccion": "Calle 456, Ciudad Nueva"
}
```

### Eliminar un cliente (cambiar estado a INACTIVO)
```
DELETE http://localhost:3000/clientes/1
```

## 2. VETERINARIOS

### Obtener todos los veterinarios
```
GET http://localhost:3000/veterinarios
```

### Crear un nuevo veterinario
```
POST http://localhost:3000/veterinarios
Content-Type: application/json

{
  "nombre": "Dr. María",
  "apellido": "González",
  "cedula_profesional": "VET123456",
  "telefono": "555-9876",
  "foto": "veterinario1.jpg"
}
```

### Actualizar un veterinario
```
PUT http://localhost:3000/veterinarios/1
Content-Type: application/json

{
  "nombre": "Dra. María Elena",
  "telefono": "555-9999"
}
```

## 3. MASCOTAS

### Obtener todas las mascotas
```
GET http://localhost:3000/mascotas
```

### Crear una nueva mascota
```
POST http://localhost:3000/mascotas
Content-Type: application/json

{
  "nombre": "Max",
  "propietario": 1,
  "especie": "Perro",
  "raza": "Labrador",
  "edad": 3,
  "sexo": "Macho",
  "foto": "mascota1.jpg"
}
```

### Obtener mascotas de un cliente específico
```
GET http://localhost:3000/mascotas?propietario=1
```

## 4. CITAS

### Obtener todas las citas
```
GET http://localhost:3000/citas
```

### Crear una nueva cita
```
POST http://localhost:3000/citas
Content-Type: application/json

{
  "cliente": 1,
  "mascota": 1,
  "veterinario": 1,
  "fecha": "2024-12-15",
  "hora": "10:00:00",
  "motivo": "Consulta general",
  "urgencia": "Media"
}
```

### Actualizar estado de una cita
```
PUT http://localhost:3000/citas/1
Content-Type: application/json

{
  "estado": "CONFIRMADA"
}
```

## 5. HISTORIAL MÉDICO

### Obtener todos los historiales
```
GET http://localhost:3000/historial
```

### Crear un nuevo historial
```
POST http://localhost:3000/historial
Content-Type: application/json

{
  "mascota": 1,
  "veterinario": 1,
  "fecha": "2024-12-01",
  "motivo": "Vacunación anual",
  "diagnostico": "Animal sano",
  "tratamiento": "Vacuna contra la rabia aplicada"
}
```

### Obtener historial de una mascota específica
```
GET http://localhost:3000/historial?mascota=1
```

## 6. PRODUCTOS

### Obtener todos los productos
```
GET http://localhost:3000/productos
```

### Crear un nuevo producto
```
POST http://localhost:3000/productos
Content-Type: application/json

{
  "nombre": "Alimento Premium para Perros",
  "descripcion": "Alimento balanceado para perros adultos",
  "precio": 45.99,
  "stock": 50,
  "categoria": "Alimentos",
  "imagen": "producto1.jpg"
}
```

### Actualizar stock de un producto
```
PUT http://localhost:3000/productos/1
Content-Type: application/json

{
  "stock": 25
}
```

## 7. MANEJO DE IMÁGENES

### Subir imagen de cliente
```
POST http://localhost:3000/imagenes/clientes/1
Content-Type: multipart/form-data

[Seleccionar archivo de imagen]
```

### Obtener imágenes de un cliente
```
GET http://localhost:3000/imagenes/clientes/1
```

### Eliminar imagen específica
```
DELETE http://localhost:3000/imagenes/clientes/1/imagen.jpg
```

## Estados y Validaciones

### Estados de Clientes/Veterinarios/Mascotas/Productos:
- `ACTIVO` (por defecto)
- `INACTIVO`

### Estados de Citas:
- `PROGRAMADA` (por defecto)
- `CONFIRMADA`
- `EN_PROGRESO`
- `COMPLETADA`
- `CANCELADA`

### Niveles de Urgencia de Citas:
- `Baja`
- `Media`
- `Alta`
- `Emergencia`

### Sexo de Mascotas:
- `Macho`
- `Hembra`

## Respuestas de Error Comunes

### 400 - Bad Request
```json
{
  "mensaje": "Error al crear el cliente: Validation error"
}
```

### 404 - Not Found
```json
{
  "mensaje": "Cliente no encontrado"
}
```

### 422 - Validation Error
```json
{
  "errores": [
    {
      "nombre": "El nombre es obligatorio."
    }
  ]
}
```

### 500 - Internal Server Error
```json
{
  "mensaje": "Error al obtener los clientes: Connection timeout"
}
```


