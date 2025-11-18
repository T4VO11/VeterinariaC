const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const baseURL = 'http://localhost:3000';

async function testProductoConImagen() {
  try {
    console.log('🧪 Probando creación de producto con imagen...\n');

    // Crear FormData
    const formData = new FormData();
    
    // Agregar datos del producto
    formData.append('nombre', 'Producto Test con Imagen');
    formData.append('descripcion', 'Descripción de prueba con imagen');
    formData.append('precio', '25.99');
    formData.append('stock', '10');
    formData.append('categoria', 'Medicamentos');
    formData.append('estado', 'Activo');

    // Crear una imagen de prueba simple (1x1 pixel PNG)
    const testImageBuffer = Buffer.from([
      0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
      0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xDE, 0x00, 0x00, 0x00,
      0x0C, 0x49, 0x44, 0x41, 0x54, 0x08, 0xD7, 0x63, 0xF8, 0x0F, 0x00, 0x00,
      0x01, 0x00, 0x01, 0x00, 0x18, 0xDD, 0x8D, 0xB4, 0x00, 0x00, 0x00, 0x00,
      0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
    ]);

    // Agregar imagen de prueba
    formData.append('imagenes', testImageBuffer, {
      filename: 'test-image.png',
      contentType: 'image/png'
    });

    console.log('Datos a enviar:');
    console.log('- Nombre: Producto Test con Imagen');
    console.log('- Descripción: Descripción de prueba con imagen');
    console.log('- Precio: 25.99');
    console.log('- Stock: 10');
    console.log('- Categoría: Medicamentos');
    console.log('- Estado: Activo');
    console.log('- Imagen: test-image.png (1x1 pixel PNG)');

    try {
      const response = await axios.post(`${baseURL}/productos/`, formData, {
        headers: {
          ...formData.getHeaders()
        }
      });
      
      console.log('\n✅ Producto creado exitosamente!');
      console.log('📋 Respuesta:', JSON.stringify(response.data, null, 2));
      
      if (response.data.datos && response.data.datos.imagen) {
        console.log('\n🖼️ URL de la imagen:', response.data.datos.imagen);
        console.log('🔗 Puedes acceder a la imagen en:', response.data.datos.imagen);
      }
      
    } catch (error) {
      console.log('\n❌ Error al crear producto:');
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

testProductoConImagen();
