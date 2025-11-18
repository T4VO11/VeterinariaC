const axios = require('axios');

async function testMascotas() {
    try {
        console.log('🔍 Probando endpoint de mascotas...');
        
        // Probar GET (obtener mascotas)
        console.log('\n1. Probando GET /mascotas/');
        const getResponse = await axios.get('http://localhost:3000/mascotas/');
        console.log('✅ GET exitoso:', getResponse.status);
        console.log('📊 Datos recibidos:', getResponse.data);
        
        // Probar POST (crear mascota)
        console.log('\n2. Probando POST /mascotas/');
        const mascotaData = {
            propietario: 1, // Asumiendo que existe un cliente con ID 1
            nombre: 'Test Mascota',
            especie: 'Perro',
            raza: 'Labrador',
            edad: 12, // 12 meses
            sexo: 'Macho',
            estado: 'Activo',
            foto: null
        };
        
        console.log('📤 Datos a enviar:', mascotaData);
        
        const postResponse = await axios.post('http://localhost:3000/mascotas/', mascotaData);
        console.log('✅ POST exitoso:', postResponse.status);
        console.log('📊 Respuesta:', postResponse.data);
        
    } catch (error) {
        console.error('❌ Error en la prueba:');
        console.error('Status:', error.response?.status);
        console.error('Message:', error.message);
        console.error('Data:', error.response?.data);
    }
}

testMascotas();
