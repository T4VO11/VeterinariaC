const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testHistorialCorregido() {
  try {
    console.log('🧪 Probando creación de historial con validaciones corregidas...\n');

    // Intentar crear un historial con datos válidos
    console.log('1️⃣ Creando historial de prueba...');
    const nuevoHistorial = {
      mascota: 1, // Corregido: mascota en lugar de id_mascota
      veterinario: 1, // Corregido: veterinario en lugar de id_veterinario
      fecha: new Date().toISOString().split('T')[0], // Fecha actual en formato YYYY-MM-DD
      motivo: 'Consulta de rutina para revisión general de la mascota',
      diagnostico: 'Examen físico normal, sin signos de enfermedad',
      tratamiento: 'Vacunación anual y desparasitación recomendada'
    };

    console.log('Datos a enviar:', JSON.stringify(nuevoHistorial, null, 2));

    try {
      const response = await axios.post(`${baseURL}/historial/`, nuevoHistorial);
      console.log('✅ Historial creado exitosamente:', response.data);
    } catch (error) {
      console.log('❌ Error al crear historial:');
      console.log('Status:', error.response?.status);
      console.log('Data:', JSON.stringify(error.response?.data, null, 2));
      console.log('Message:', error.message);
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

testHistorialCorregido();
