const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testCitaCorregida() {
  try {
    console.log('🧪 Probando creación de cita con datos corregidos...\n');

    const nuevaCita = {
      id_cliente: 1, // Corregido: id_cliente en lugar de cliente
      id_mascota: 1, // Corregido: id_mascota en lugar de mascota
      id_veterinario: 1, // Corregido: id_veterinario en lugar de veterinario
      fecha: '2024-01-15',
      hora: '10:30:00',
      motivo: 'Consulta de rutina para revisión general de la mascota',
      urgencia: 'Baja',
      estado: 'PENDIENTE' // Corregido: PENDIENTE en lugar de Pendiente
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

testCitaCorregida();
