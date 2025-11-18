-- Script SQL para agregar columnas de autenticación
-- Ejecutar en phpMyAdmin o MySQL

-- Agregar columnas a veterinarios
ALTER TABLE veterinarios 
ADD COLUMN email VARCHAR(255) NULL UNIQUE AFTER telefono,
ADD COLUMN contrasena VARCHAR(255) NULL AFTER email,
ADD COLUMN rol ENUM('administrador', 'veterinario') NULL DEFAULT NULL AFTER contrasena;

-- Agregar columnas a clientes
ALTER TABLE clientes 
ADD COLUMN email VARCHAR(255) NULL UNIQUE AFTER direccion,
ADD COLUMN contrasena VARCHAR(255) NULL AFTER email;

-- Verificar que se agregaron correctamente
SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE, COLUMN_DEFAULT 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'veterinarios' 
AND COLUMN_NAME IN ('email', 'contrasena', 'rol');

SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE, COLUMN_DEFAULT 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'clientes' 
AND COLUMN_NAME IN ('email', 'contrasena');

