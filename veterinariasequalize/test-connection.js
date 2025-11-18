const db = require('./models');

async function testConnection() {
  try {
    console.log('🔄 Probando conexión a la base de datos...');
    
    // Verificar conexión
    await db.sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida correctamente');
    
    // Sincronizar modelos
    await db.sequelize.sync({ force: false });
    console.log('✅ Modelos sincronizados correctamente');
    
    // Probar consultas básicas
    console.log('\n📊 Probando consultas...');
    
    // Contar registros en cada tabla
    const clientes = await db.Cliente.count();
    const veterinarios = await db.Veterinario.count();
    const mascotas = await db.Mascota.count();
    const citas = await db.Cita.count();
    const historiales = await db.Historial.count();
    const productos = await db.Producto.count();
    const pagos = await db.Pago.count();
    
    console.log(`👥 Clientes: ${clientes}`);
    console.log(`👩‍⚕️ Veterinarios: ${veterinarios}`);
    console.log(`🐶 Mascotas: ${mascotas}`);
    console.log(`📅 Citas: ${citas}`);
    console.log(`📋 Historiales: ${historiales}`);
    console.log(`🧴 Productos: ${productos}`);
    console.log(`💳 Pagos: ${pagos}`);
    
    // Probar una consulta con relaciones
    if (clientes > 0) {
      console.log('\n🔗 Probando relaciones...');
      const clienteConMascotas = await db.Cliente.findOne({
        include: [{
          model: db.Mascota,
          as: 'Mascotas'
        }]
      });
      
      if (clienteConMascotas) {
        console.log(`✅ Cliente encontrado: ${clienteConMascotas.nombre} ${clienteConMascotas.apellido}`);
        console.log(`   Mascotas: ${clienteConMascotas.Mascotas ? clienteConMascotas.Mascotas.length : 0}`);
      }
    }
    
    console.log('\n🎉 ¡Todas las pruebas pasaron correctamente!');
    console.log('🚀 El backend está listo para recibir peticiones del frontend');
    
  } catch (error) {
    console.error('❌ Error en las pruebas:', error);
  } finally {
    // Cerrar conexión
    await db.sequelize.close();
    console.log('\n🔌 Conexión cerrada');
  }
}

testConnection();
