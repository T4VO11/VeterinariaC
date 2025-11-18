# Ejemplos de Uso de la API Veterinaria

## 🚀 Ejemplos de Requests

### 1. Crear un Cliente

```bash
curl -X POST http://localhost:3000/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "telefono": "+1234567890",
    "direccion": "Calle Principal 123",
    "estado": "ACTIVO"
  }'
```

### 2. Crear un Cliente con Imágenes

```bash
curl -X POST http://localhost:3000/clientes \
  -F "nombre=María García" \
  -F "email=maria@email.com" \
  -F "telefono=+1234567891" \
  -F "imagenes=@foto1.jpg" \
  -F "imagenes=@foto2.jpg"
```

### 3. Crear una Mascota

```bash
curl -X POST http://localhost:3000/mascotas \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Max",
    "raza": "Golden Retriever",
    "especie": "Perro",
    "edad": 3,
    "sexo": "MACHO",
    "id_cliente": 1
  }'
```

### 4. Crear un Veterinario

```bash
curl -X POST http://localhost:3000/veterinarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Dr. Carlos López",
    "especialidad": "Cirugía",
    "telefono": "+1234567892",
    "email": "carlos@veterinaria.com",
    "usuario": "dr_carlos",
    "contrasena": "password123"
  }'
```

### 5. Crear una Cita

```bash
curl -X POST http://localhost:3000/citas \
  -H "Content-Type: application/json" \
  -d '{
    "id_cliente": 1,
    "id_mascota": 1,
    "id_veterinario": 1,
    "fecha": "2024-01-15",
    "hora": "10:30",
    "motivo": "Consulta de rutina",
    "urgencia": "BAJA",
    "observaciones": "Primera visita"
  }'
```

### 6. Crear un Historial Clínico

```bash
curl -X POST http://localhost:3000/historiales \
  -H "Content-Type: application/json" \
  -d '{
    "fecha": "2024-01-15",
    "motivo": "Consulta de rutina",
    "diagnostico": "Animal en buen estado de salud",
    "tratamiento": "Vacunación anual",
    "id_mascota": 1,
    "id_veterinario": 1
  }'
```

## 📋 Consultas GET

### Obtener todos los clientes
```bash
curl http://localhost:3000/clientes
```

### Obtener un cliente específico
```bash
curl http://localhost:3000/clientes/1
```

### Obtener mascotas de un cliente (usando relaciones)
```bash
curl http://localhost:3000/mascotas?cliente_id=1
```

## 🖼️ Manejo de Imágenes

### Subir imagen para un cliente
```bash
curl -X POST http://localhost:3000/clientes/1/imagenes \
  -F "imagen=@nueva_foto.jpg"
```

### Obtener imágenes de un cliente
```bash
curl http://localhost:3000/clientes/1/imagenes
```

### Eliminar una imagen específica
```bash
curl -X DELETE http://localhost:3000/clientes/1/imagenes/imagen-1234567890-123456789.jpg
```

## 🔄 Actualizaciones

### Actualizar cliente
```bash
curl -X PUT http://localhost:3000/clientes/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Carlos Pérez",
    "telefono": "+1234567899"
  }'
```

### Actualizar mascota
```bash
curl -X PUT http://localhost:3000/mascotas/1 \
  -H "Content-Type: application/json" \
  -d '{
    "edad": 4,
    "peso": 25.5
  }'
```

## 🗑️ Eliminaciones (Soft Delete)

### Marcar cliente como inactivo
```bash
curl -X DELETE http://localhost:3000/clientes/1
```

### Eliminar cita
```bash
curl -X DELETE http://localhost:3000/citas/1
```

## 🔍 Respuestas de Ejemplo

### Respuesta exitosa (Crear Cliente)
```json
{
  "mensaje": "Cliente creado exitosamente",
  "datos": {
    "id_cliente": 1,
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "telefono": "+1234567890",
    "direccion": "Calle Principal 123",
    "estado": "ACTIVO",
    "imagenes": ["imagen-1234567890-123456789.jpg"]
  }
}
```

### Respuesta de error (Validación)
```json
{
  "errors": [
    {
      "nombre": "El campo nombre es requerido."
    },
    {
      "email": "Debe ser un correo electrónico válido."
    }
  ]
}
```

### Respuesta 404 (No encontrado)
```json
{
  "mensaje": "Cliente no encontrado"
}
```

## 🧪 Casos de Prueba

### 1. Validación de Email Duplicado
```bash
# Primer cliente
curl -X POST http://localhost:3000/clientes \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Cliente 1", "email": "test@email.com"}'

# Segundo cliente con mismo email (debería fallar)
curl -X POST http://localhost:3000/clientes \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Cliente 2", "email": "test@email.com"}'
```

### 2. Validación de Datos Faltantes
```bash
curl -X POST http://localhost:3000/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "",
    "email": "email-invalido"
  }'
```

### 3. Subida de Imagen con Formato Inválido
```bash
curl -X POST http://localhost:3000/clientes/1/imagenes \
  -F "imagen=@documento.pdf"
```

## 📊 Consultas con Filtros

### Buscar clientes activos
```bash
curl http://localhost:3000/clientes?estado=ACTIVO
```

### Buscar mascotas por especie
```bash
curl http://localhost:3000/mascotas?especie=Perro
```

### Buscar citas por veterinario
```bash
curl http://localhost:3000/citas?veterinario_id=1
```

## 🔐 Headers Recomendados

Para requests que incluyan JSON:
```bash
-H "Content-Type: application/json"
```

Para requests que incluyan archivos:
```bash
-H "Content-Type: multipart/form-data"
```

Para requests con autenticación (futuro):
```bash
-H "Authorization: Bearer tu_token_aqui"
```

## 🚨 Códigos de Estado HTTP

- **200**: OK - Operación exitosa
- **201**: Created - Recurso creado exitosamente
- **400**: Bad Request - Solicitud incorrecta
- **404**: Not Found - Recurso no encontrado
- **409**: Conflict - Conflicto (recurso duplicado)
- **422**: Unprocessable Entity - Error de validación
- **500**: Internal Server Error - Error interno del servidor
