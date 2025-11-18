const db = require('./models');

async function setupDatabase() {
  try {
    console.log('🔄 Sincronizando base de datos...');
    
    // Sincronizar modelos (crear tablas si no existen)
    await db.sequelize.sync({ force: false });
    console.log('✅ Base de datos MySQL sincronizada correctamente');
    
    // Verificar conexión
    await db.sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida');
    
    console.log('\n📋 Tablas creadas:');
    console.log('- clientes');
    console.log('- veterinarios');
    console.log('- mascotas');
    console.log('- citas');
    console.log('- historial_medico');
    console.log('- productos');
    
    console.log('\n📁 Base de datos MySQL: veterinaria');
    console.log('\n🚀 Servidor listo para usar!');
    console.log('📖 Revisa el archivo postman-examples.md para ejemplos de uso');
    
  } catch (error) {
    console.error('❌ Error al configurar la base de datos:', error);
  } finally {
    // Cerrar conexión
    await db.sequelize.close();
  }
}

setupDatabase();
