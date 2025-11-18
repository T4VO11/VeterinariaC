const { Sequelize } = require('sequelize');

// Configuración de la base de datos
const sequelize = new Sequelize({
  dialect: 'mysql',
  host: '127.0.0.1',
  port: 3306,
  username: 'root',
  password: '',
  database: 'veterinaria',
  logging: console.log
});

async function checkHistorialTable() {
  try {
    console.log('🔍 Verificando estructura de la tabla historial_medico...\n');

    // Conectar a la base de datos
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos establecida');

    // Verificar la estructura de la tabla
    const [results] = await sequelize.query('DESCRIBE historial_medico');
    console.log('\n📊 Estructura de la tabla historial_medico:');
    console.table(results);

    // Verificar si hay datos
    const [count] = await sequelize.query('SELECT COUNT(*) as total FROM historial_medico');
    console.log(`\n📈 Total de registros en historial_medico: ${count[0].total}`);

    // Verificar datos de mascotas y veterinarios
    const [mascotas] = await sequelize.query('SELECT COUNT(*) as total FROM mascotas WHERE estado = "Activo"');
    console.log(`🐕 Total de mascotas activas: ${mascotas[0].total}`);

    const [veterinarios] = await sequelize.query('SELECT COUNT(*) as total FROM veterinarios WHERE estado = "Activo"');
    console.log(`👨‍⚕️ Total de veterinarios activos: ${veterinarios[0].total}`);

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await sequelize.close();
  }
}

checkHistorialTable();
