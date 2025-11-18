// middlewares/auth.js

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'veterinaria_secret_key_2024';

// Middleware para verificar token JWT
function verificarToken(req, res, next) {
  try {
    // Obtener token del header Authorization
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ 
        mensaje: 'Token no proporcionado' 
      });
    }

    // El formato es: "Bearer <token>"
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ 
        mensaje: 'Token no válido' 
      });
    }

    // Verificar y decodificar token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Agregar información del usuario al request
    req.usuario = decoded;
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        mensaje: 'Token expirado' 
      });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        mensaje: 'Token inválido' 
      });
    }
    return res.status(500).json({ 
      mensaje: 'Error al verificar token: ' + error.message 
    });
  }
}

// Middleware para verificar que el usuario sea cliente (para el portal del cliente)
function verificarCliente(req, res, next) {
  // Primero verificar token
  verificarToken(req, res, () => {
    // Luego verificar que sea cliente
    if (req.usuario.tipo !== 'cliente') {
      return res.status(403).json({ 
        mensaje: 'Acceso denegado. Se requiere ser cliente' 
      });
    }
    next();
  });
}

// Middleware para verificar que el usuario sea administrador
function verificarAdmin(req, res, next) {
  // Primero verificar token
  verificarToken(req, res, () => {
    // Luego verificar que sea veterinario y administrador
    if (req.usuario.tipo !== 'veterinario' || req.usuario.rol !== 'administrador') {
      return res.status(403).json({ 
        mensaje: 'Acceso denegado. Se requiere rol de administrador' 
      });
    }
    next();
  });
}

// Middleware para verificar que el usuario sea veterinario (administrador o veterinario)
function verificarVeterinario(req, res, next) {
  // Primero verificar token
  verificarToken(req, res, () => {
    // Luego verificar que sea veterinario
    if (req.usuario.tipo !== 'veterinario') {
      return res.status(403).json({ 
        mensaje: 'Acceso denegado. Se requiere ser veterinario' 
      });
    }
    next();
  });
}

module.exports = {
  verificarToken,
  verificarAdmin,
  verificarVeterinario,
  verificarCliente
};

