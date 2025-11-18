const db = require('./models');

async function addHistoriales() {
  try {
    console.log('🔄 Agregando historiales de prueba...');
    
    // Verificar conexión
    await db.sequelize.authenticate();
    console.log('✅ Conexión establecida');
    
    // Verificar si ya hay historiales
    const count = await db.Historial.count();
    if (count > 0) {
      console.log(`ℹ️ Ya hay ${count} historiales en la base de datos`);
      return;
    }
    
    // Buscar mascotas y veterinarios existentes
    const mascotas = await db.Mascota.findAll({ limit: 2 });
    const veterinarios = await db.Veterinario.findAll({ limit: 2 });
    
    if (mascotas.length === 0 || veterinarios.length === 0) {
      console.log('❌ No hay mascotas o veterinarios. Ejecuta "npm run seed" primero');
      return;
    }
    
    // Crear historiales de prueba
    const historiales = await Promise.all([
      db.Historial.create({
        mascota: mascotas[0].id,
        veterinario: veterinarios[0].id,
        fecha: '2024-12-01',
        motivo: 'Consulta de rutina',
        diagnostico: 'Animal en buen estado de salud general',
        tratamiento: 'Vacunación anual aplicada'
      }),
      db.Historial.create({
        mascota: mascotas.length > 1 ? mascotas[1].id : mascotas[0].id,
        veterinario: veterinarios.length > 1 ? veterinarios[1].id : veterinarios[0].id,
        fecha: '2024-12-05',
        motivo: 'Revisión post-operatoria',
        diagnostico: 'Cicatrización normal',
        tratamiento: 'Continuar con antibióticos por 3 días'
      })
    ]);
    
    console.log(`✅ Creados ${historiales.length} historiales de prueba`);
    
    // Mostrar los historiales creados
    const todosHistoriales = await db.Historial.findAll({
      include: [
        {
          model: db.Mascota,
          as: 'Mascota',
          attributes: ['id', 'nombre', 'especie']
        },
        {
          model: db.Veterinario,
          as: 'Veterinario',
          attributes: ['id', 'nombre', 'apellido']
        }
      ]
    });
    
    console.log('\n📋 Historiales en la base de datos:');
    todosHistoriales.forEach((h, index) => {
      console.log(`${index + 1}. ID: ${h.id} | Mascota: ${h.Mascota?.nombre} | Veterinario: ${h.Veterinario?.nombre} ${h.Veterinario?.apellido} | Motivo: ${h.motivo}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await db.sequelize.close();
  }
}

addHistoriales();
