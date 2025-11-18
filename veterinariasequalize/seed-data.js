const db = require('./models');

async function seedData() {
  try {
    console.log('🌱 Iniciando inserción de datos de prueba...');
    
    // Verificar si ya hay datos
    const clientesCount = await db.Cliente.count();
    if (clientesCount > 0) {
      console.log('ℹ️ La base de datos ya contiene datos. Saltando inserción de datos de prueba.');
      return;
    }
    
    // Crear clientes
    console.log('👥 Creando clientes...');
    const cliente1 = await db.Cliente.create({
      nombre: 'Juan',
      apellido: 'Pérez',
      telefono: '555-1234',
      direccion: 'Calle Principal 123',
      estado: 'Activo',
      foto: 'cliente1.jpg'
    });
    
    const cliente2 = await db.Cliente.create({
      nombre: 'María',
      apellido: 'García',
      telefono: '555-5678',
      direccion: 'Avenida Central 456',
      estado: 'Activo',
      foto: 'cliente2.jpg'
    });
    
    // Crear veterinarios
    console.log('👩‍⚕️ Creando veterinarios...');
    const veterinario1 = await db.Veterinario.create({
      nombre: 'Dr. Carlos',
      apellido: 'López',
      cedula_profesional: 'VET123456',
      telefono: '555-9876',
      especialidad: 'Cirugía',
      estado: 'Activo',
      foto: 'veterinario1.jpg'
    });
    
    const veterinario2 = await db.Veterinario.create({
      nombre: 'Dra. Ana',
      apellido: 'Martínez',
      cedula_profesional: 'VET789012',
      telefono: '555-5432',
      especialidad: 'Medicina Interna',
      estado: 'Activo',
      foto: 'veterinario2.jpg'
    });
    
    // Crear mascotas
    console.log('🐶 Creando mascotas...');
    const mascota1 = await db.Mascota.create({
      nombre: 'Max',
      propietario: cliente1.id,
      especie: 'Perro',
      raza: 'Labrador',
      edad: 3,
      sexo: 'Macho',
      estado: 'Activo',
      foto: 'mascota1.jpg'
    });
    
    const mascota2 = await db.Mascota.create({
      nombre: 'Luna',
      propietario: cliente2.id,
      especie: 'Gato',
      raza: 'Persa',
      edad: 2,
      sexo: 'Hembra',
      estado: 'Activo',
      foto: 'mascota2.jpg'
    });
    
    // Crear citas
    console.log('📅 Creando citas...');
    await db.Cita.create({
      cliente: cliente1.id,
      mascota: mascota1.id,
      veterinario: veterinario1.id,
      fecha: '2024-12-15',
      hora: '10:00:00',
      motivo: 'Consulta de rutina',
      urgencia: 'Baja',
      estado: 'Pendiente'
    });
    
    await db.Cita.create({
      cliente: cliente2.id,
      mascota: mascota2.id,
      veterinario: veterinario2.id,
      fecha: '2024-12-16',
      hora: '14:30:00',
      motivo: 'Vacunación anual',
      urgencia: 'Media',
      estado: 'Pendiente'
    });
    
    // Crear historiales
    console.log('📋 Creando historiales...');
    await db.Historial.create({
      mascota: mascota1.id,
      veterinario: veterinario1.id,
      fecha: '2024-12-01',
      motivo: 'Consulta general',
      diagnostico: 'Animal en buen estado de salud',
      tratamiento: 'Vacunación aplicada'
    });
    
    // Crear productos
    console.log('🧴 Creando productos...');
    await db.Producto.create({
      nombre: 'Alimento Premium para Perros',
      descripcion: 'Alimento balanceado para perros adultos',
      precio: 45.99,
      stock: 50,
      categoria: 'Alimentos',
      estado: 'Activo',
      imagen: 'producto1.jpg'
    });
    
    await db.Producto.create({
      nombre: 'Juguete para Gatos',
      descripcion: 'Juguete interactivo para gatos',
      precio: 12.50,
      stock: 25,
      categoria: 'Juguetes',
      estado: 'Activo',
      imagen: 'producto2.jpg'
    });
    
    // Crear pagos
    console.log('💳 Creando pagos...');
    await db.Pago.create({
      metodo_pago: 'Efectivo',
      estado_pago: 'PAGADO',
      fecha: '2024-12-01',
      total: 45.99,
      id_cliente: cliente1.id
    });
    
    console.log('✅ Datos de prueba insertados correctamente!');
    console.log('\n📊 Resumen de datos creados:');
    console.log(`👥 Clientes: 2`);
    console.log(`👩‍⚕️ Veterinarios: 2`);
    console.log(`🐶 Mascotas: 2`);
    console.log(`📅 Citas: 2`);
    console.log(`📋 Historiales: 1`);
    console.log(`🧴 Productos: 2`);
    console.log(`💳 Pagos: 1`);
    
  } catch (error) {
    console.error('❌ Error al insertar datos de prueba:', error);
  } finally {
    await db.sequelize.close();
  }
}

seedData();
