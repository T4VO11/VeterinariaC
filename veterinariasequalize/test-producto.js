const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testProducto() {
  try {
    console.log('🧪 Probando creación de producto...\n');

    // Verificar datos disponibles
    console.log('1️⃣ Verificando servidor...');
    try {
      const healthCheck = await axios.get(`${baseURL}/`);
      console.log('✅ Servidor respondiendo');
    } catch (error) {
      console.log('❌ Servidor no responde:', error.message);
      return;
    }

    // Verificar endpoint de productos
    console.log('\n2️⃣ Verificando endpoint de productos...');
    try {
      const productos = await axios.get(`${baseURL}/productos/`);
      console.log('✅ Endpoint de productos funcionando');
      console.log('📊 Productos existentes:', productos.data.productos ? productos.data.productos.length : 0);
    } catch (error) {
      console.log('❌ Error en endpoint de productos:', error.response?.data || error.message);
    }

    // Crear producto de prueba
    console.log('\n3️⃣ Creando producto de prueba...');
    const nuevoProducto = {
      nombre: 'Producto de Prueba',
      descripcion: 'Descripción del producto de prueba para verificar funcionamiento',
      precio: 25.50,
      stock: 10,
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
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

testProducto();
