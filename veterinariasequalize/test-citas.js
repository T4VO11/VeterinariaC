const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testCitas() {
  try {
    console.log('🧪 Probando endpoints de citas...\n');

    // 1. Obtener todas las citas
    console.log('1️⃣ Obteniendo todas las citas...');
    const responseCitas = await axios.get(`${baseURL}/citas/`);
    console.log('✅ Citas obtenidas:', responseCitas.data);
    console.log('');

    // 2. Crear una nueva cita de prueba
    console.log('2️⃣ Creando una nueva cita...');
    const nuevaCita = {
      cliente: 1, // ID del cliente
      mascota: 1, // ID de la mascota
      veterinario: 1, // ID del veterinario
      fecha: '2024-01-15',
      hora: '10:30:00',
      motivo: 'Consulta de rutina para revisión general',
      urgencia: 'Baja',
      estado: 'Pendiente'
    };

    const responseCrear = await axios.post(`${baseURL}/citas/`, nuevaCita);
    console.log('✅ Cita creada:', responseCrear.data);
    console.log('');

    // 3. Obtener la cita creada por ID
    if (responseCrear.data.datos && responseCrear.data.datos.id) {
      const citaId = responseCrear.data.datos.id;
      console.log('3️⃣ Obteniendo cita por ID:', citaId);
      const responseCita = await axios.get(`${baseURL}/citas/${citaId}`);
      console.log('✅ Cita obtenida:', responseCita.data);
      console.log('');
    }

    console.log('🎉 Todas las pruebas de citas completadas exitosamente!');

  } catch (error) {
    console.error('❌ Error en las pruebas de citas:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else if (error.request) {
      console.error('No se pudo conectar al servidor');
    } else {
      console.error('Error:', error.message);
    }
  }
}

// Ejecutar las pruebas
testCitas();
