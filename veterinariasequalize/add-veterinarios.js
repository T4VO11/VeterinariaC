const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function addVeterinarios() {
  try {
    console.log('👨‍⚕️ Agregando veterinarios de prueba...\n');

    const veterinarios = [
      {
        nombre: 'Dr. María',
        apellido: 'González',
        cedula_profesional: 'VET123456',
        telefono: '555-0456',
        especialidad: 'Medicina General',
        estado: 'Activo'
      },
      {
        nombre: 'Dr. Carlos',
        apellido: 'López',
        cedula_profesional: 'VET789012',
        telefono: '555-0789',
        especialidad: 'Cirugía',
        estado: 'Activo'
      },
      {
        nombre: 'Dra. Ana',
        apellido: 'Martínez',
        cedula_profesional: 'VET345678',
        telefono: '555-0123',
        especialidad: 'Dermatología',
        estado: 'Activo'
      }
    ];

    for (let i = 0; i < veterinarios.length; i++) {
      console.log(`${i + 1}️⃣ Creando veterinario: ${veterinarios[i].nombre} ${veterinarios[i].apellido}`);
      
      try {
        const response = await axios.post(`${baseURL}/veterinarios/`, veterinarios[i]);
        console.log('✅ Veterinario creado:', response.data.datos.nombre, response.data.datos.apellido);
      } catch (error) {
        console.log('❌ Error al crear veterinario:', error.response?.data || error.message);
      }
      console.log('');
    }

    console.log('🎉 Veterinarios agregados! Verificando...\n');

    // Verificar veterinarios creados
    const response = await axios.get(`${baseURL}/veterinarios/`);
    console.log('📊 Total de veterinarios:', response.data.datos ? response.data.datos.length : 0);
    
    if (response.data.datos && response.data.datos.length > 0) {
      console.log('👨‍⚕️ Veterinarios disponibles:');
      response.data.datos.forEach((vet, index) => {
        console.log(`   ${index + 1}. ${vet.nombre} ${vet.apellido} - ${vet.especialidad}`);
      });
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

addVeterinarios();
