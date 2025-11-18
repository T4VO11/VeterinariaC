const axios = require('axios');

async function testProductoCompleto() {
    console.log('🧪 Probando creación de producto con imagen...\n');

    try {
        // 1. Crear un producto con imagen usando FormData
        const FormData = require('form-data');
        const fs = require('fs');
        const path = require('path');

        const formData = new FormData();
        formData.append('nombre', 'Producto de Prueba');
        formData.append('descripcion', 'Descripción del producto de prueba para verificar la funcionalidad');
        formData.append('precio', '25.99');
        formData.append('stock', '50');
        formData.append('categoria', 'Medicamentos');
        formData.append('estado', 'Activo');

        // Crear un archivo de imagen de prueba (1x1 pixel PNG)
        const testImageBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
        formData.append('imagenes', testImageBuffer, {
            filename: 'test-image.png',
            contentType: 'image/png'
        });

        console.log('📤 Enviando datos del producto...');
        const response = await axios.post('http://localhost:3000/productos/', formData, {
            headers: {
                ...formData.getHeaders()
            }
        });

        console.log('✅ Producto creado exitosamente!');
        console.log('📊 Respuesta del servidor:', JSON.stringify(response.data, null, 2));

        // 2. Verificar que el producto se creó correctamente
        const productoId = response.data.datos.id;
        console.log(`\n🔍 Verificando producto con ID: ${productoId}`);

        const getResponse = await axios.get(`http://localhost:3000/productos/${productoId}`);
        console.log('📋 Datos del producto obtenidos:', JSON.stringify(getResponse.data, null, 2));

        // 3. Listar todos los productos para verificar que aparece en la lista
        console.log('\n📋 Listando todos los productos...');
        const listResponse = await axios.get('http://localhost:3000/productos/');
        console.log('📊 Total de productos:', listResponse.data.productos?.length || 0);
        
        if (listResponse.data.productos && listResponse.data.productos.length > 0) {
            const ultimoProducto = listResponse.data.productos[listResponse.data.productos.length - 1];
            console.log('🆕 Último producto creado:', {
                id: ultimoProducto.id,
                nombre: ultimoProducto.nombre,
                imagen: ultimoProducto.imagen,
                tieneImagen: !!ultimoProducto.imagen
            });
        }

        console.log('\n🎉 ¡Prueba completada exitosamente!');

    } catch (error) {
        console.error('❌ Error en la prueba:', error.response?.data || error.message);
        if (error.response) {
            console.error('📊 Status:', error.response.status);
            console.error('📋 Headers:', error.response.headers);
        }
    }
}

// Ejecutar la prueba
testProductoCompleto();

