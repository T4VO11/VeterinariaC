// controllers/auth.controller.js

const { Veterinario, Cliente } = require('../models');
const { Op } = require('sequelize');
const jwt = require('jsonwebtoken');

// Clave secreta para JWT (en producción debería estar en variables de entorno)
const JWT_SECRET = process.env.JWT_SECRET || 'veterinaria_secret_key_2024';

// Función para generar token JWT
function generarToken(usuario, tipo, rol) {
  return jwt.sign(
    { 
      id: usuario.id, 
      email: usuario.email,
      tipo: tipo, // 'veterinario' o 'cliente'
      rol: rol || null, // 'administrador', 'veterinario' o null
      nombre: `${usuario.nombre} ${usuario.apellido}`
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
}

// Login unificado (busca en veterinarios primero, luego en clientes)
async function login(req, res) {
  try {
    const { email, contrasena } = req.body;

    // Validar que se proporcionen email y contraseña
    if (!email || !contrasena) {
      return res.status(400).json({ 
        mensaje: 'Email y contraseña son obligatorios' 
      });
    }

    // Buscar primero en veterinarios (por email o cédula_profesional)
    let usuario = await Veterinario.findOne({ 
      where: {
        [Op.or]: [
          { email: email },
          { cedula_profesional: email }
        ]
      }
    });

    let tipoUsuario = 'veterinario';
    let rol = null;

    // Si no se encuentra en veterinarios, buscar en clientes (por email o teléfono)
    if (!usuario) {
      usuario = await Cliente.findOne({ 
        where: {
          [Op.or]: [
            { email: email },
            { telefono: email }
          ]
        }
      });
      tipoUsuario = 'cliente';
    } else {
      // Si es veterinario, obtener su rol
      rol = usuario.rol;
    }

    // Si no se encuentra en ninguna tabla
    if (!usuario) {
      return res.status(401).json({ 
        mensaje: 'Credenciales inválidas' 
      });
    }

    // Verificar estado del usuario
    if (usuario.estado !== 'Activo') {
      return res.status(401).json({ 
        mensaje: 'Usuario inactivo' 
      });
    }

    // Verificar contraseña (sin hash por ahora)
    if (usuario.contrasena !== contrasena) {
      return res.status(401).json({ 
        mensaje: 'Credenciales inválidas' 
      });
    }

    // Generar token
    const token = generarToken(usuario, tipoUsuario, rol);

    // Preparar datos del usuario para retornar (sin contraseña)
    const usuarioData = {
      id: usuario.id,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      tipo: tipoUsuario,
      rol: rol,
      estado: usuario.estado
    };

    // Si es veterinario, agregar campos adicionales
    if (tipoUsuario === 'veterinario') {
      usuarioData.cedula_profesional = usuario.cedula_profesional;
      usuarioData.especialidad = usuario.especialidad;
    }

    res.status(200).json({
      mensaje: 'Login exitoso',
      datos: {
        usuario: usuarioData,
        token: token
      }
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ 
      mensaje: 'Error al iniciar sesión: ' + error.message 
    });
  }
}

// Verificar token (usuario autenticado)
async function verificarToken(req, res) {
  try {
    // El usuario ya está autenticado por el middleware
    const usuarioInfo = req.usuario; // Viene del middleware de autenticación
    
    // Buscar datos actualizados del usuario
    let usuario;
    if (usuarioInfo.tipo === 'veterinario') {
      usuario = await Veterinario.findByPk(usuarioInfo.id);
    } else {
      usuario = await Cliente.findByPk(usuarioInfo.id);
    }

    if (!usuario) {
      return res.status(404).json({ 
        mensaje: 'Usuario no encontrado' 
      });
    }

    const usuarioData = {
      id: usuario.id,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      tipo: usuarioInfo.tipo,
      rol: usuario.rol || null,
      estado: usuario.estado
    };

    if (usuarioInfo.tipo === 'veterinario') {
      usuarioData.cedula_profesional = usuario.cedula_profesional;
      usuarioData.especialidad = usuario.especialidad;
    }

    res.status(200).json({
      mensaje: 'Token válido',
      datos: usuarioData
    });
  } catch (error) {
    res.status(500).json({ 
      mensaje: 'Error al verificar token: ' + error.message 
    });
  }
}

module.exports = {
  login,
  verificarToken
};

