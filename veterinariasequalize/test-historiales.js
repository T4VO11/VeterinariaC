const db = require('./models');

async function testHistoriales() {
  try {
    console.log('🔄 Probando endpoint de historiales...');
    
    // Verificar conexión
    await db.sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida');
    
    // Probar consulta de historiales
    const historiales = await db.Historial.findAll({
      include: [
        {
          model: db.Mascota,
          as: 'Mascota',
          attributes: ['id', 'nombre', 'especie', 'raza']
        },
        {
          model: db.Veterinario,
          as: 'Veterinario',
          attributes: ['id', 'nombre', 'apellido', 'especialidad']
        }
      ]
    });
    
    console.log(`📋 Historiales encontrados: ${historiales.length}`);
    
    if (historiales.length > 0) {
      console.log('📄 Primer historial:');
      console.log(JSON.stringify(historiales[0], null, 2));
    } else {
      console.log('⚠️ No hay historiales en la base de datos');
      console.log('💡 Ejecuta "npm run seed" para agregar datos de prueba');
    }
    
    // Simular la respuesta del controlador
    const response = { datos: historiales };
    console.log('\n🔗 Respuesta del controlador:');
    console.log(JSON.stringify(response, null, 2));
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await db.sequelize.close();
  }
}

testHistoriales();
