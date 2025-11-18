const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (imágenes)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Sincronizar base de datos
db.sequelize.sync({ force: false }).then(() => {
  console.log('✅ Base de datos MySQL sincronizada correctamente');
  console.log('📊 Base de datos: veterinaria');
  console.log('🔗 Conectado a MySQL/phpMyAdmin');
}).catch(err => {
  console.error('❌ Error al sincronizar la base de datos:', err);
  console.log('💡 Verifica que MySQL esté corriendo y la base de datos exista');
});

const citasRoutes = require('./routes/citas.routes.js');
const clienteRoutes = require('./routes/cliente.routes.js');
const historialRoutes = require('./routes/historial.routes.js');
const mascotaRoutes = require('./routes/mascota.routes.js');
const veterinarioRoutes = require('./routes/veterinario.routes.js');
const pagoRoutes = require('./routes/pago.routes.js');
const imagenesRoutes = require('./routes/imagenes.routes.js');
const productoRoutes = require('./routes/producto.routes.js');
const authRoutes = require('./routes/auth.routes.js');

app.use('/auth', authRoutes);
app.use('/productos', productoRoutes);
app.use('/imagenes', imagenesRoutes); 
app.use('/pagos', pagoRoutes);
app.use('/citas', citasRoutes);
app.use('/clientes', clienteRoutes);
app.use('/mascotas', mascotaRoutes);
app.use('/historial', historialRoutes);
app.use('/veterinarios', veterinarioRoutes);

app.get('/', (req, res) => {
  res.send('Bienvenido a  Veterinaria');
});

const PORT = 3000; 
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});