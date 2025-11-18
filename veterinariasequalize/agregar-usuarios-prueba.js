// Script para agregar usuarios de prueba con email y contraseña
const db = require('./models');

async function agregarUsuariosPrueba() {
  try {
    console.log('🔄 Agregando usuarios de prueba...');
    
    // Sincronizar modelos
    await db.sequelize.sync({ force: false });
    console.log('✅ Modelos sincronizados');

    const { Veterinario, Cliente } = db;

    // Crear veterinario administrador
    const [admin, createdAdmin] = await Veterinario.findOrCreate({
      where: { email: 'admin@veterinaria.com' },
      defaults: {
        nombre: 'Admin',
        apellido: 'Sistema',
        cedula_profesional: 'VET-ADMIN-001',
        telefono: '3312345678',
        email: 'admin@veterinaria.com',
        contrasena: 'admin123',
        rol: 'administrador',
        estado: 'Activo',
        especialidad: 'Administración'
      }
    });

    if (createdAdmin) {
      console.log('✅ Veterinario administrador creado:');
      console.log('   Email: admin@veterinaria.com');
      console.log('   Contraseña: admin123');
      console.log('   Cédula: VET-ADMIN-001');
    } else {
      console.log('⚠️  Veterinario administrador ya existe');
    }

    // Crear veterinario regular
    const [veterinario, createdVet] = await Veterinario.findOrCreate({
      where: { email: 'vet@veterinaria.com' },
      defaults: {
        nombre: 'Veterinario',
        apellido: 'Prueba',
        cedula_profesional: 'VET-001',
        telefono: '3323456789',
        email: 'vet@veterinaria.com',
        contrasena: 'vet123',
        rol: 'veterinario',
        estado: 'Activo',
        especialidad: 'Medicina General'
      }
    });

    if (createdVet) {
      console.log('✅ Veterinario regular creado:');
      console.log('   Email: vet@veterinaria.com');
      console.log('   Contraseña: vet123');
      console.log('   Cédula: VET-001');
    } else {
      console.log('⚠️  Veterinario regular ya existe');
    }

    // Crear cliente de prueba
    const [cliente, createdCliente] = await Cliente.findOrCreate({
      where: { email: 'cliente@veterinaria.com' },
      defaults: {
        nombre: 'Cliente',
        apellido: 'Prueba',
        telefono: '3334567890',
        direccion: 'Calle de Prueba 123',
        email: 'cliente@veterinaria.com',
        contrasena: 'cliente123',
        estado: 'Activo'
      }
    });

    if (createdCliente) {
      console.log('✅ Cliente creado:');
      console.log('   Email: cliente@veterinaria.com');
      console.log('   Contraseña: cliente123');
      console.log('   Teléfono: 3334567890');
    } else {
      console.log('⚠️  Cliente ya existe');
    }

    console.log('\n🎉 Usuarios de prueba listos!');
    console.log('\n📝 Credenciales de acceso:');
    console.log('\n   ADMINISTRADOR:');
    console.log('   - Email: admin@veterinaria.com');
    console.log('   - Cédula: VET-ADMIN-001');
    console.log('   - Contraseña: admin123');
    console.log('\n   VETERINARIO:');
    console.log('   - Email: vet@veterinaria.com');
    console.log('   - Cédula: VET-001');
    console.log('   - Contraseña: vet123');
    console.log('\n   CLIENTE:');
    console.log('   - Email: cliente@veterinaria.com');
    console.log('   - Teléfono: 3334567890');
    console.log('   - Contraseña: cliente123');

  } catch (error) {
    console.error('❌ Error al crear usuarios:', error);
  } finally {
    await db.sequelize.close();
  }
}

agregarUsuariosPrueba();

