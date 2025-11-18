const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testCitaFinal() {
  try {
    console.log('🧪 Probando creación de cita con datos finales...\n');

    const nuevaCita = {
      cliente: 1, // Corregido: cliente en lugar de id_cliente
      mascota: 1, // Corregido: mascota en lugar de id_mascota
      veterinario: 1, // Corregido: veterinario en lugar de id_veterinario
      fecha: '2024-01-15',
      hora: '10:30:00',
      motivo: 'Consulta de rutina para revisión general de la mascota',
      urgencia: 'Baja',
      estado: 'Pendiente' // Corregido: Pendiente en lugar de PENDIENTE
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

testCitaFinal();
