const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function debugHistorial() {
  try {
    console.log('🔍 Debugging historial creation...\n');

    // 1. Verificar si el servidor está corriendo
    console.log('1️⃣ Verificando servidor...');
    try {
      const healthCheck = await axios.get(`${baseURL}/`);
      console.log('✅ Servidor respondiendo');
    } catch (error) {
      console.log('❌ Servidor no responde:', error.message);
      return;
    }

    // 2. Verificar endpoint de historiales
    console.log('\n2️⃣ Verificando endpoint de historiales...');
    try {
      const historiales = await axios.get(`${baseURL}/historial/`);
      console.log('✅ Endpoint de historiales funcionando');
      console.log('📊 Historiales existentes:', historiales.data.datos ? historiales.data.datos.length : 0);
    } catch (error) {
      console.log('❌ Error en endpoint de historiales:', error.response?.data || error.message);
    }

    // 3. Verificar datos de mascotas
    console.log('\n3️⃣ Verificando mascotas...');
    try {
      const mascotas = await axios.get(`${baseURL}/mascotas/`);
      console.log('✅ Mascotas disponibles:', mascotas.data.mascotas ? mascotas.data.mascotas.length : 0);
      if (mascotas.data.mascotas && mascotas.data.mascotas.length > 0) {
        console.log('   Primera mascota:', {
          id: mascotas.data.mascotas[0].id,
          nombre: mascotas.data.mascotas[0].nombre,
          estado: mascotas.data.mascotas[0].estado
        });
      }
    } catch (error) {
      console.log('❌ Error al obtener mascotas:', error.response?.data || error.message);
    }

    // 4. Verificar datos de veterinarios
    console.log('\n4️⃣ Verificando veterinarios...');
    try {
      const veterinarios = await axios.get(`${baseURL}/veterinarios/`);
      console.log('✅ Veterinarios disponibles:', veterinarios.data.veterinarios ? veterinarios.data.veterinarios.length : 0);
      if (veterinarios.data.veterinarios && veterinarios.data.veterinarios.length > 0) {
        console.log('   Primer veterinario:', {
          id: veterinarios.data.veterinarios[0].id,
          nombre: veterinarios.data.veterinarios[0].nombre,
          estado: veterinarios.data.veterinarios[0].estado
        });
      }
    } catch (error) {
      console.log('❌ Error al obtener veterinarios:', error.response?.data || error.message);
    }

    // 5. Intentar crear historial
    console.log('\n5️⃣ Intentando crear historial...');
    const nuevoHistorial = {
      mascota: 1,
      veterinario: 1,
      fecha: new Date().toISOString().split('T')[0],
      motivo: 'Prueba de creación de historial',
      diagnostico: 'Diagnóstico de prueba',
      tratamiento: 'Tratamiento de prueba'
    };

    console.log('Datos a enviar:', JSON.stringify(nuevoHistorial, null, 2));

    try {
      const response = await axios.post(`${baseURL}/historial/`, nuevoHistorial);
      console.log('✅ Historial creado exitosamente!');
      console.log('📋 Respuesta:', response.data);
    } catch (error) {
      console.log('❌ Error al crear historial:');
      console.log('   Status:', error.response?.status);
      console.log('   Status Text:', error.response?.statusText);
      console.log('   Data:', JSON.stringify(error.response?.data, null, 2));
      console.log('   Headers:', error.response?.headers);
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

debugHistorial();
