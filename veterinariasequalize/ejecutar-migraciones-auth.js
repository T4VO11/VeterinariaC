// Script para ejecutar las migraciones de autenticación
const db = require('./models');

async function ejecutarMigraciones() {
  try {
    console.log('🔄 Ejecutando migraciones de autenticación...');
    
    const { QueryTypes } = require('sequelize');
    
    // Verificar si ya existen las columnas
    const [veterinariosColumns] = await db.sequelize.query(
      "SHOW COLUMNS FROM veterinarios LIKE 'email'",
      { type: QueryTypes.SELECT }
    );
    
    const [clientesColumns] = await db.sequelize.query(
      "SHOW COLUMNS FROM clientes LIKE 'email'",
      { type: QueryTypes.SELECT }
    );

    if (veterinariosColumns && veterinariosColumns.length > 0) {
      console.log('⚠️  La columna email ya existe en veterinarios');
    } else {
      console.log('📝 Agregando columnas a veterinarios...');
      await db.sequelize.query(`
        ALTER TABLE veterinarios 
        ADD COLUMN email VARCHAR(255) NULL UNIQUE AFTER telefono,
        ADD COLUMN contrasena VARCHAR(255) NULL AFTER email,
        ADD COLUMN rol ENUM('administrador', 'veterinario') NULL DEFAULT NULL AFTER contrasena
      `);
      console.log('✅ Columnas agregadas a veterinarios');
    }

    if (clientesColumns && clientesColumns.length > 0) {
      console.log('⚠️  La columna email ya existe en clientes');
    } else {
      console.log('📝 Agregando columnas a clientes...');
      await db.sequelize.query(`
        ALTER TABLE clientes 
        ADD COLUMN email VARCHAR(255) NULL UNIQUE AFTER direccion,
        ADD COLUMN contrasena VARCHAR(255) NULL AFTER email
      `);
      console.log('✅ Columnas agregadas a clientes');
    }

    console.log('\n🎉 Migraciones de autenticación completadas!');
    console.log('📝 Ahora puedes ejecutar: node agregar-usuarios-prueba.js');

  } catch (error) {
    console.error('❌ Error al ejecutar migraciones:', error);
    console.log('\n💡 Si el error es sobre ENUM, intenta ejecutar manualmente:');
    console.log('   - Agregar email y contrasena primero');
    console.log('   - Luego agregar rol con ENUM');
  } finally {
    await db.sequelize.close();
  }
}

ejecutarMigraciones();

