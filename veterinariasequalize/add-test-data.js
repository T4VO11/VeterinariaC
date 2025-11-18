const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function addTestData() {
  try {
    console.log('📝 Agregando datos de prueba...\n');

    // 1. Crear cliente de prueba
    console.log('1️⃣ Creando cliente de prueba...');
    const cliente = {
      nombre: 'Juan',
      apellido: 'Pérez',
      telefono: '555-0123',
      email: 'juan.perez@email.com',
      direccion: 'Calle Principal 123',
      estado: 'Activo'
    };

    const responseCliente = await axios.post(`${baseURL}/clientes/`, cliente);
    console.log('✅ Cliente creado:', responseCliente.data);
    const clienteId = responseCliente.data.datos.id;
    console.log('');

    // 2. Crear veterinario de prueba
    console.log('2️⃣ Creando veterinario de prueba...');
    const veterinario = {
      nombre: 'Dr. María',
      apellido: 'González',
      cedula_profesional: 'VET123456',
      telefono: '555-0456',
      especialidad: 'Medicina General',
      estado: 'Activo'
    };

    const responseVeterinario = await axios.post(`${baseURL}/veterinarios/`, veterinario);
    console.log('✅ Veterinario creado:', responseVeterinario.data);
    const veterinarioId = responseVeterinario.data.datos.id;
    console.log('');

    // 3. Crear mascota de prueba
    console.log('3️⃣ Creando mascota de prueba...');
    const mascota = {
      nombre: 'Max',
      especie: 'Perro',
      raza: 'Labrador',
      edad: 3,
      sexo: 'Macho',
      propietario: clienteId,
      estado: 'Activo'
    };

    const responseMascota = await axios.post(`${baseURL}/mascotas/`, mascota);
    console.log('✅ Mascota creada:', responseMascota.data);
    const mascotaId = responseMascota.data.datos.id;
    console.log('');

    // 4. Crear cita de prueba
    console.log('4️⃣ Creando cita de prueba...');
    const cita = {
      cliente: clienteId,
      mascota: mascotaId,
      veterinario: veterinarioId,
      fecha: '2024-01-15',
      hora: '10:30:00',
      motivo: 'Consulta de rutina para revisión general',
      urgencia: 'Baja',
      estado: 'Pendiente'
    };

    const responseCita = await axios.post(`${baseURL}/citas/`, cita);
    console.log('✅ Cita creada:', responseCita.data);
    console.log('');

    console.log('🎉 Todos los datos de prueba agregados exitosamente!');
    console.log('📊 Resumen:');
    console.log(`   - Cliente ID: ${clienteId}`);
    console.log(`   - Veterinario ID: ${veterinarioId}`);
    console.log(`   - Mascota ID: ${mascotaId}`);

  } catch (error) {
    console.error('❌ Error al agregar datos de prueba:');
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

addTestData();
