const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function testHistorial() {
  try {
    console.log('🧪 Probando creación de historial...\n');

    // Primero verificar datos disponibles
    console.log('1️⃣ Verificando datos disponibles...');
    
    // Verificar mascotas
    try {
      const mascotas = await axios.get(`${baseURL}/mascotas/`);
      console.log('✅ Mascotas disponibles:', mascotas.data.mascotas ? mascotas.data.mascotas.length : 0);
      if (mascotas.data.mascotas && mascotas.data.mascotas.length > 0) {
        console.log('   Primera mascota:', mascotas.data.mascotas[0]);
      }
    } catch (error) {
      console.log('❌ Error al obtener mascotas:', error.response?.data || error.message);
    }

    // Verificar veterinarios
    try {
      const veterinarios = await axios.get(`${baseURL}/veterinarios/`);
      console.log('✅ Veterinarios disponibles:', veterinarios.data.veterinarios ? veterinarios.data.veterinarios.length : 0);
      if (veterinarios.data.veterinarios && veterinarios.data.veterinarios.length > 0) {
        console.log('   Primer veterinario:', veterinarios.data.veterinarios[0]);
      }
    } catch (error) {
      console.log('❌ Error al obtener veterinarios:', error.response?.data || error.message);
    }
    console.log('');

    // Intentar crear un historial con datos válidos
    console.log('2️⃣ Creando historial de prueba...');
    const nuevoHistorial = {
      mascota: 1, // ID de la mascota
      veterinario: 1, // ID del veterinario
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

testHistorial();
