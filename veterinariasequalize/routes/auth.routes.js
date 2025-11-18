const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller.js');
const { verificarToken } = require('../middlewares/auth.js');

// Ruta pública para login
router.post('/login', authController.login);

// Ruta protegida para verificar token
router.get('/verificar', verificarToken, authController.verificarToken);

module.exports = router;

