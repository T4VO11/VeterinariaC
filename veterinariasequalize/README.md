# API Veterinaria - Sistema de Gestión

API REST desarrollada con Express.js y Sequelize para la gestión de una clínica veterinaria.

## 🚀 Características

- **CRUD completo** para clientes, mascotas, veterinarios, citas, historiales médicos y productos
- **Validaciones robustas** con Sequelize
- **Manejo de imágenes** con Multer
- **Base de datos** configurada con Sequelize (MySQL)
- **Manejo de errores** global
- **CORS** configurado
- **Relaciones** entre modelos bien definidas
- **Optimizado para Angular** con endpoints RESTful

## 📋 Requisitos

- Node.js (versión 14 o superior)
- MySQL o SQLite
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd veterinariasequalize
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar la base de datos**
   - Editar `config/config.json` con tus credenciales de MySQL
   - Crear la base de datos "veterinaria" en MySQL

4. **Configurar y ejecutar la base de datos**
```bash
# Ejecutar el script de configuración
node setup-database.js

# O ejecutar migraciones manualmente
npm run db:migrate
```

## 🚀 Uso

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📚 Endpoints de la API

### Clientes
- `GET /clientes` - Obtener todos los clientes
- `GET /clientes/:id` - Obtener un cliente específico
- `POST /clientes` - Crear nuevo cliente
- `PUT /clientes/:id` - Actualizar cliente
- `DELETE /clientes/:id` - Eliminar cliente (soft delete)

### Mascotas
- `GET /mascotas` - Obtener todas las mascotas
- `GET /mascotas/:id` - Obtener una mascota específica
- `POST /mascotas` - Crear nueva mascota
- `PUT /mascotas/:id` - Actualizar mascota
- `DELETE /mascotas/:id` - Eliminar mascota (soft delete)

### Veterinarios
- `GET /veterinarios` - Obtener todos los veterinarios
- `GET /veterinarios/:id` - Obtener un veterinario específico
- `POST /veterinarios` - Crear nuevo veterinario
- `PUT /veterinarios/:id` - Actualizar veterinario
- `DELETE /veterinarios/:id` - Eliminar veterinario (soft delete)

### Citas
- `GET /citas` - Obtener todas las citas
- `GET /citas/:id` - Obtener una cita específica
- `POST /citas` - Crear nueva cita
- `PUT /citas/:id` - Actualizar cita
- `DELETE /citas/:id` - Eliminar cita

### Historiales Médicos
- `GET /historial` - Obtener todos los historiales
- `GET /historial/:id` - Obtener un historial específico
- `POST /historial` - Crear nuevo historial
- `PUT /historial/:id` - Actualizar historial
- `DELETE /historial/:id` - Eliminar historial

### Productos
- `GET /productos` - Obtener todos los productos
- `GET /productos/:id` - Obtener un producto específico
- `POST /productos` - Crear nuevo producto
- `PUT /productos/:id` - Actualizar producto
- `DELETE /productos/:id` - Eliminar producto (soft delete)

### Manejo de Imágenes (Clientes)
- `GET /clientes/:id/imagenes` - Obtener imágenes de un cliente
- `POST /clientes/:id/imagenes` - Subir imagen para un cliente
- `DELETE /clientes/:id/imagenes/:filename` - Eliminar imagen específica

## 🔧 Estructura del Proyecto

```
veterinariasequalize/
├── config/
│   └── config.json          # Configuración de base de datos
├── controllers/             # Controladores de la API
├── middlewares/            # Middlewares personalizados
│   ├── clienteValidator.js
│   ├── mascotaValidator.js
│   ├── veterinarioValidator.js
│   ├── citaValidator.js
│   ├── historialValidator.js
│   ├── multerConfig.js
│   └── images.js
├── models/                 # Modelos de Sequelize
├── routes/                 # Definición de rutas
├── uploads/               # Archivos subidos (imágenes)
├── migrations/            # Migraciones de base de datos
├── seeders/              # Datos de prueba
├── index.js              # Punto de entrada de la aplicación
├── package.json
└── README.md
```

## 📝 Validaciones

Cada endpoint tiene validaciones específicas:

### Cliente
- Nombre: requerido, 2-100 caracteres, solo letras
- Email: opcional, formato válido
- Teléfono: opcional, formato válido
- Estado: ACTIVO/INACTIVO

### Mascota
- Nombre: requerido, 2-50 caracteres
- Edad: opcional, 0-50 años
- Sexo: MACHO/HEMBRA
- ID Cliente: requerido

### Veterinario
- Nombre: requerido, 2-100 caracteres
- Email: requerido, único
- Usuario: requerido, 3-50 caracteres
- Contraseña: requerida, 6-100 caracteres

### Cita
- Fecha: formato ISO8601
- Hora: formato HH:MM
- Motivo: 3-255 caracteres
- Urgencia: BAJA/MEDIA/ALTA/CRITICA

## 🖼️ Manejo de Imágenes

- **Formatos soportados**: JPEG, JPG, PNG, GIF
- **Tamaño máximo**: 5MB por imagen
- **Límite**: 5 imágenes por cliente
- **Directorio**: `uploads/clientes/`

## 🔒 Manejo de Errores

La API maneja diferentes tipos de errores:

- **400**: Solicitud incorrecta
- **404**: Recurso no encontrado
- **409**: Conflicto (recurso duplicado)
- **422**: Error de validación
- **500**: Error interno del servidor

## 🛡️ Seguridad

- Validación de entrada en todos los endpoints
- Sanitización de datos
- Manejo seguro de archivos
- CORS configurado

## 📊 Base de Datos

### Relaciones
- Cliente → Mascotas (1:N)
- Cliente → Citas (1:N)
- Mascota → Historiales (1:N)
- Veterinario → Historiales (1:N)
- Veterinario → Citas (1:N)

## 🚀 Comandos Útiles

```bash
# Desarrollo con auto-reload
npm run dev

# Crear migración
npx sequelize-cli migration:generate --name nombre-migracion

# Crear seeder
npx sequelize-cli seed:generate --name nombre-seeder

# Reset completo de base de datos
npm run db:drop && npm run db:create && npm run db:migrate
```

## 📄 Licencia

MIT

## 👥 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o necesitas ayuda, por favor abre un issue en el repositorio.


