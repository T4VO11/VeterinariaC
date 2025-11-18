const { Cliente } = require('./models');

async function checkClientesDB() {
  try {
    console.log('🔍 Verificando clientes en la base de datos...\n');

    const clientes = await Cliente.findAll();
    
    console.log(`📊 Total de clientes encontrados: ${clientes.length}\n`);
    
    clientes.forEach((cliente, index) => {
      const clienteData = cliente.toJSON();
      console.log(`👤 Cliente ${index + 1}:`);
      console.log(`   ID: ${clienteData.id}`);
      console.log(`   Nombre: ${clienteData.nombre} ${clienteData.apellido}`);
      console.log(`   Teléfono: ${clienteData.telefono}`);
      console.log(`   Estado: ${clienteData.estado}`);
      console.log(`   Foto URL: ${clienteData.foto || 'SIN FOTO'}`);
      console.log(`   Dirección: ${clienteData.direccion}`);
      console.log('   ---');
    });

  } catch (error) {
    console.error('❌ Error al consultar la base de datos:', error.message);
  }
}

checkClientesDB();
