const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testCrearCita() {
  try {
    console.log('🧪 Probando creación de cita...\n');

    // Primero verificar veterinarios específicamente
    console.log('1️⃣ Verificando veterinarios...');
    try {
      const responseVets = await axios.get(`${baseURL}/veterinarios/`);
      console.log('Respuesta completa de veterinarios:', JSON.stringify(responseVets.data, null, 2));
    } catch (error) {
      console.log('❌ Error al obtener veterinarios:', error.response?.data || error.message);
    }
    console.log('');

    // Intentar crear una cita con datos válidos
    console.log('2️⃣ Creando cita de prueba...');
    const nuevaCita = {
      cliente: 1, // ID del cliente existente
      mascota: 1, // ID de la mascota existente
      veterinario: 1, // ID del veterinario (asumiendo que existe)
      fecha: '2024-01-15',
      hora: '10:30:00',
      motivo: 'Consulta de rutina para revisión general de la mascota',
      urgencia: 'Baja',
      estado: 'Pendiente'
    };

    console.log('Datos a enviar:', JSON.stringify(nuevaCita, null, 2));

    try {
      const response = await axios.post(`${baseURL}/citas/`, nuevaCita);
      console.log('✅ Cita creada exitosamente:', response.data);
    } catch (error) {
      console.log('❌ Error al crear cita:');
      console.log('Status:', error.response?.status);
      console.log('Data:', JSON.stringify(error.response?.data, null, 2));
      console.log('Message:', error.message);
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

testCrearCita();
