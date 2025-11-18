const axios = require('axios');

const baseURL = 'http://localhost:3000';

async function checkData() {
  try {
    console.log('🔍 Verificando datos disponibles...\n');

    // Verificar clientes
    console.log('1️⃣ Verificando clientes...');
    try {
      const clientes = await axios.get(`${baseURL}/clientes/`);
      console.log('✅ Clientes disponibles:', clientes.data.datos ? clientes.data.datos.length : 0);
      if (clientes.data.datos && clientes.data.datos.length > 0) {
        console.log('   Primer cliente:', clientes.data.datos[0]);
      }
    } catch (error) {
      console.log('❌ Error al obtener clientes:', error.response?.data || error.message);
    }
    console.log('');

    // Verificar mascotas
    console.log('2️⃣ Verificando mascotas...');
    try {
      const mascotas = await axios.get(`${baseURL}/mascotas/`);
      console.log('✅ Mascotas disponibles:', mascotas.data.mascotas ? mascotas.data.mascotas.length : 0);
      if (mascotas.data.mascotas && mascotas.data.mascotas.length > 0) {
        console.log('   Primera mascota:', mascotas.data.mascotas[0]);
      }
    } catch (error) {
      console.log('❌ Error al obtener mascotas:', error.response?.data || error.message);
    }
    console.log('');

    // Verificar veterinarios
    console.log('3️⃣ Verificando veterinarios...');
    try {
      const veterinarios = await axios.get(`${baseURL}/veterinarios/`);
      console.log('✅ Veterinarios disponibles:', veterinarios.data.datos ? veterinarios.data.datos.length : 0);
      if (veterinarios.data.datos && veterinarios.data.datos.length > 0) {
        console.log('   Primer veterinario:', veterinarios.data.datos[0]);
      }
    } catch (error) {
      console.log('❌ Error al obtener veterinarios:', error.response?.data || error.message);
    }
    console.log('');

    // Verificar citas
    console.log('4️⃣ Verificando citas...');
    try {
      const citas = await axios.get(`${baseURL}/citas/`);
      console.log('✅ Citas disponibles:', citas.data.citas ? citas.data.citas.length : 0);
      if (citas.data.citas && citas.data.citas.length > 0) {
        console.log('   Primera cita:', citas.data.citas[0]);
      }
    } catch (error) {
      console.log('❌ Error al obtener citas:', error.response?.data || error.message);
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

checkData();
