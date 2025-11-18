const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testProductoSimple() {
  try {
    console.log('🧪 Probando creación de producto (versión simple)...\n');

    // Crear producto de prueba
    const nuevoProducto = {
      nombre: 'Producto Test',
      descripcion: 'Descripción de prueba',
      precio: 15.99,
      stock: 5,
      categoria: 'Medicamentos',
      estado: 'Activo'
    };

    console.log('Datos a enviar:', JSON.stringify(nuevoProducto, null, 2));

    try {
      const response = await axios.post(`${baseURL}/productos/`, nuevoProducto);
      console.log('✅ Producto creado exitosamente!');
      console.log('📋 Respuesta:', response.data);
    } catch (error) {
      console.log('❌ Error al crear producto:');
      console.log('   Status:', error.response?.status);
      console.log('   Status Text:', error.response?.statusText);
      console.log('   Data:', JSON.stringify(error.response?.data, null, 2));
      
      if (error.response?.data?.errors) {
        console.log('\n🔍 Errores de validación:');
        error.response.data.errors.forEach(err => {
          console.log(`   - ${Object.keys(err)[0]}: ${Object.values(err)[0]}`);
        });
      }
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

testProductoSimple();
