const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testImagenCliente() {
  try {
    console.log('🧪 Probando acceso a imagen de cliente...\n');

    // URL de la imagen que vemos en el archivo
    const imagenURL = 'http://localhost:3000/uploads/clientes/imagenes-1761616026635-177102825.png';
    
    console.log('🔗 Probando URL:', imagenURL);
    
    try {
      const response = await axios.get(imagenURL);
      console.log('✅ Imagen accesible!');
      console.log('📊 Status:', response.status);
      console.log('📏 Tamaño:', response.headers['content-length'], 'bytes');
      console.log('🎨 Tipo:', response.headers['content-type']);
    } catch (error) {
      console.log('❌ Error al acceder a la imagen:');
      console.log('   Status:', error.response?.status);
      console.log('   Status Text:', error.response?.statusText);
    }

    // También probar obtener clientes para ver qué URLs tienen
    console.log('\n🔍 Obteniendo lista de clientes...');
    try {
      const response = await axios.get(`${baseURL}/clientes/`);
      console.log('✅ Clientes obtenidos:');
      console.log('📊 Total clientes:', response.data.datos?.length || 0);
      
      if (response.data.datos) {
        response.data.datos.forEach((cliente, index) => {
          console.log(`\n👤 Cliente ${index + 1}:`);
          console.log(`   ID: ${cliente.id}`);
          console.log(`   Nombre: ${cliente.nombre} ${cliente.apellido}`);
          console.log(`   Foto URL: ${cliente.foto || 'SIN FOTO'}`);
          console.log(`   Estado: ${cliente.estado}`);
        });
      }
    } catch (error) {
      console.log('❌ Error al obtener clientes:');
      console.log('   Status:', error.response?.status);
      console.log('   Data:', error.response?.data);
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

testImagenCliente();
