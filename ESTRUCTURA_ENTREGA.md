# 📁 ESTRUCTURA DE CARPETAS PARA ENTREGA

## ✅ CARPETAS Y ARCHIVOS A INCLUIR

### 📂 Backend (`veterinariasequalize/`)

**INCLUIR:**
```
veterinariasequalize/
├── config/
│   └── config.json (configuración de base de datos)
├── controllers/
│   ├── auth.controller.js ⭐ (Autenticación)
│   ├── cliente.controller.js
│   ├── veterinario.controller.js
│   ├── mascota.controller.js
│   ├── citas.controller.js
│   ├── historial.controller.js
│   ├── producto.controller.js
│   └── ... (todos los controladores)
├── middlewares/
│   ├── auth.js ⭐ (Middleware de autenticación JWT)
│   ├── clienteValidator.js
│   ├── veterinarioValidator.js
│   └── ... (todos los middlewares)
├── models/
│   ├── cliente.js ⭐ (tiene campos email, contrasena)
│   ├── veterinario.js ⭐ (tiene campos email, contrasena, rol)
│   ├── mascota.js
│   ├── cita.js
│   ├── historial.js
│   ├── producto.js
│   └── index.js
├── routes/
│   ├── auth.routes.js ⭐ (Rutas de autenticación)
│   ├── cliente.routes.js
│   ├── veterinario.routes.js
│   └── ... (todas las rutas)
├── migrations/
│   ├── 20241201000008-add-auth-fields-to-veterinarios.js ⭐
│   ├── 20241201000009-add-auth-fields-to-clientes.js ⭐
│   └── ... (todas las migraciones)
├── index.js (archivo principal del servidor)
├── package.json
└── README.md
```

**ARCHIVOS ESPECÍFICOS DE AUTENTICACIÓN:**
- `controllers/auth.controller.js` - Controlador de login y verificación de token
- `middlewares/auth.js` - Middleware de verificación JWT
- `routes/auth.routes.js` - Rutas de autenticación
- `agregar-usuarios-prueba.js` - Script para crear usuarios de prueba
- `ejecutar-migraciones-auth.js` - Script para ejecutar migraciones de autenticación
- `add-columns-auth.sql` - SQL alternativo para agregar campos de autenticación

---

### 📂 Frontend (`veterinariaA/`)

**INCLUIR:**
```
veterinariaA/
├── src/
│   ├── app/
│   │   ├── login/ ⭐ (Componente de login)
│   │   │   ├── login.ts
│   │   │   ├── login.html
│   │   │   └── login.css
│   │   ├── guards/
│   │   │   └── auth.guard.ts ⭐ (Guards de autenticación)
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts ⭐ (Interceptor JWT)
│   │   ├── services/
│   │   │   └── auth-service.ts ⭐ (Servicio de autenticación)
│   │   ├── interface/
│   │   │   └── usuario.ts ⭐ (Interfaces de usuario)
│   │   ├── dashboard-cliente/ ⭐ (Portal del cliente)
│   │   ├── cliente/
│   │   ├── veterinario/
│   │   ├── mascotas/
│   │   ├── citas/
│   │   ├── historiales/
│   │   ├── productos/
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.routes.ts ⭐ (Rutas con guards)
│   │   └── app.config.ts ⭐ (Configuración con interceptor)
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## ❌ ARCHIVOS Y CARPETAS A EXCLUIR (NO SUBIR)

### Carpetas a EXCLUIR:
- ❌ `node_modules/` (en ambas carpetas)
- ❌ `uploads/` (imágenes subidas - son muy pesadas)
- ❌ `db/veterinaria.sqlite` (si existe, es base de datos local)
- ❌ `.git/` (si existe)
- ❌ `dist/` o `build/` (carpetas de compilación)
- ❌ Archivos `.env` (si contienen credenciales sensibles)

### Archivos de prueba/temporales a EXCLUIR (opcional):
- ❌ `test-*.js` (archivos de prueba)
- ❌ `check-*.js` (archivos de verificación)
- ❌ `debug-*.js` (archivos de depuración)
- ❌ `add-*.js` (scripts temporales de datos de prueba)

---

## 📋 ESTRUCTURA MÍNIMA RECOMENDADA PARA ENTREGA

```
NG/
├── veterinariasequalize/ (Backend)
│   ├── config/
│   ├── controllers/
│   │   └── auth.controller.js ⭐
│   ├── middlewares/
│   │   └── auth.js ⭐
│   ├── models/
│   │   ├── cliente.js ⭐
│   │   └── veterinario.js ⭐
│   ├── routes/
│   │   └── auth.routes.js ⭐
│   ├── migrations/
│   │   ├── 20241201000008-add-auth-fields-to-veterinarios.js ⭐
│   │   └── 20241201000009-add-auth-fields-to-clientes.js ⭐
│   ├── index.js
│   ├── package.json
│   ├── agregar-usuarios-prueba.js ⭐
│   └── README.md
│
└── veterinariaA/ (Frontend)
    ├── src/
    │   └── app/
    │       ├── login/ ⭐
    │       ├── guards/
    │       │   └── auth.guard.ts ⭐
    │       ├── interceptors/
    │       │   └── auth.interceptor.ts ⭐
    │       ├── services/
    │       │   └── auth-service.ts ⭐
    │       ├── interface/
    │       │   └── usuario.ts ⭐
    │       ├── dashboard-cliente/ ⭐
    │       ├── app.routes.ts ⭐
    │       └── app.config.ts ⭐
    ├── package.json
    └── README.md
```

---

## 📝 ARCHIVOS CLAVE DE AUTENTICACIÓN (⭐)

### Backend:
1. **`controllers/auth.controller.js`** - Login y verificación de token
2. **`middlewares/auth.js`** - Middleware de autenticación JWT
3. **`routes/auth.routes.js`** - Rutas de autenticación
4. **`models/cliente.js`** - Modelo con campos `email` y `contrasena`
5. **`models/veterinario.js`** - Modelo con campos `email`, `contrasena` y `rol`
6. **`migrations/20241201000008-add-auth-fields-to-veterinarios.js`** - Migración de campos auth para veterinarios
7. **`migrations/20241201000009-add-auth-fields-to-clientes.js`** - Migración de campos auth para clientes

### Frontend:
1. **`login/login.ts`** - Componente de login
2. **`guards/auth.guard.ts`** - Guards de protección de rutas
3. **`interceptors/auth.interceptor.ts`** - Interceptor para agregar JWT a requests
4. **`services/auth-service.ts`** - Servicio de autenticación
5. **`interface/usuario.ts`** - Interfaces de usuario y login
6. **`app.routes.ts`** - Rutas con guards aplicados
7. **`app.config.ts`** - Configuración con interceptor

---

## 📦 PASOS PARA PREPARAR LA ENTREGA

1. **Crear carpeta de entrega:**
   ```
   mkdir Entrega_Veterinaria
   ```

2. **Copiar carpetas principales (sin node_modules):**
   - Copiar `veterinariasequalize/` (sin node_modules y uploads)
   - Copiar `veterinariaA/` (sin node_modules y dist)

3. **Crear archivo `.gitignore` o excluir manualmente:**
   ```
   node_modules/
   uploads/
   dist/
   *.log
   .env
   ```

4. **Incluir documentación:**
   - README.md con instrucciones de instalación
   - Documentación de la API (si existe)

---

## 🔗 INFORMACIÓN PARA EL ENLACE DE DRIVE

**Estructura sugerida:**
```
Entrega_Veterinaria/
├── Backend/
│   └── veterinariasequalize/
└── Frontend/
    └── veterinariaA/
```

**Tamaño estimado (sin node_modules):**
- Backend: ~2-5 MB
- Frontend: ~5-10 MB
- **Total: ~10-15 MB**

---

## ✅ CHECKLIST ANTES DE SUBIR

- [ ] Eliminar carpetas `node_modules/`
- [ ] Eliminar carpeta `uploads/` (imágenes)
- [ ] Eliminar archivos `test-*.js` (opcional)
- [ ] Incluir `package.json` en ambas carpetas
- [ ] Incluir `README.md` con instrucciones
- [ ] Verificar que estén los archivos de autenticación (⭐)
- [ ] Verificar que las migraciones estén incluidas
- [ ] Comprimir en ZIP o subir carpeta completa

---

## 📌 NOTAS IMPORTANTES

1. **No incluir credenciales** en `config/config.json` (usar valores genéricos o documentar)
2. **Incluir instrucciones** para instalar dependencias (`npm install`)
3. **Documentar** cómo ejecutar las migraciones
4. **Mencionar** que se necesita crear usuarios de prueba con `agregar-usuarios-prueba.js`
5. **Instalar dependencias de autenticación** en backend:
   ```bash
   npm install jsonwebtoken
   ```

---

## 📦 DEPENDENCIAS CLAVE PARA AUTENTICACIÓN

### Backend (`veterinariasequalize/package.json`):
- `jsonwebtoken` - Para generar y verificar tokens JWT
- `express` - Framework web
- `sequelize` - ORM para base de datos
- `mysql2` - Driver de MySQL

### Frontend (`veterinariaA/package.json`):
- `@angular/router` - Para guards de rutas
- `@angular/common/http` - Para interceptores HTTP
- Ya incluidas en las dependencias estándar de Angular

---

## 🚀 INSTRUCCIONES DE INSTALACIÓN (Para incluir en README)

### Backend:
```bash
cd veterinariasequalize
npm install
npm install jsonwebtoken  # Si no está en package.json
node ejecutar-migraciones-auth.js
node agregar-usuarios-prueba.js
npm start
```

### Frontend:
```bash
cd veterinariaA
npm install
ng serve
```

---

## 👤 USUARIOS DE PRUEBA (creados por agregar-usuarios-prueba.js)

1. **Administrador:**
   - Email/Cédula: `admin@vet.com` o cédula del admin
   - Contraseña: `admin123`

2. **Veterinario:**
   - Email/Cédula: `vet@vet.com` o cédula del veterinario
   - Contraseña: `vet123`

3. **Cliente:**
   - Email/Teléfono: `cliente@email.com` o teléfono del cliente
   - Contraseña: `cliente123`

