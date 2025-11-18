// controllers/clienteController.js

const { Cliente, Mascota, Cita, Historial, Veterinario } = require('../models'); // Importamos los modelos
const { Op } = require('sequelize');
const { getImagesById, deleteImage: deleteImageFile } = require('../middlewares/images');

// Obtener todos los clientes
async function index(req, res) {
    try {
        const clientes = await Cliente.findAll();
        res.json({ datos: clientes });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los clientes: ' + error.message });
    }
}

async function show(req, res) {
    try {
        const id = req.params.id;
        const cliente = await Cliente.findByPk(id);

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }
        
        const imagenes = getImagesById('clientes', id);
        
        const clienteData = cliente.toJSON();
        clienteData.imagenes = imagenes;
        
        res.status(200).json({ datos: clienteData });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en la consulta: ' + error.message });
    }
}

// Obtener datos del cliente autenticado (portal del cliente)
async function miPortal(req, res) {
    try {
        const clienteId = req.usuario.id; // ID del cliente autenticado
        
        // Obtener información del cliente
        const cliente = await Cliente.findByPk(clienteId);
        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }

        // Obtener mascotas del cliente
        const mascotas = await Mascota.findAll({
            where: { propietario: clienteId }
        });

        // Obtener IDs de las mascotas del cliente
        const mascotaIds = mascotas.map(m => m.id);

        // Obtener citas del cliente
        const citas = await Cita.findAll({
            where: { cliente: clienteId },
            include: [
                {
                    model: Mascota,
                    attributes: ['id', 'nombre', 'especie', 'raza']
                },
                {
                    model: Veterinario,
                    attributes: ['id', 'nombre', 'apellido', 'especialidad']
                }
            ],
            order: [['fecha', 'DESC'], ['hora', 'DESC']]
        });

        // Obtener historiales de las mascotas del cliente
        const historiales = await Historial.findAll({
            where: mascotaIds.length > 0 ? {
                mascota: {
                    [Op.in]: mascotaIds
                }
            } : { id: -1 }, // Si no tiene mascotas, no retornar historiales
            include: [
                {
                    model: Mascota,
                    as: 'Mascota',
                    attributes: ['id', 'nombre', 'especie', 'raza']
                },
                {
                    model: Veterinario,
                    as: 'Veterinario',
                    attributes: ['id', 'nombre', 'apellido', 'especialidad']
                }
            ],
            order: [['fecha', 'DESC']]
        });

        res.status(200).json({
            datos: {
                cliente: cliente,
                mascotas: mascotas,
                citas: citas,
                historiales: historiales
            }
        });
    } catch (error) {
        console.error('Error en miPortal:', error);
        res.status(500).json({ mensaje: 'Error al obtener datos del portal: ' + error.message });
    }
}

// Crear un nuevo cliente
async function store(req, res) {
    try {
        console.log('Datos recibidos:', req.body);
        console.log('Archivos recibidos:', req.files);
        
        // Preparar datos del cliente
        const clienteData = { ...req.body };
        
        // Si hay imágenes, guardar la URL de la primera imagen en el campo foto
        if (req.files && req.files.length > 0) {
            clienteData.foto = req.files[0].publicUrl;
            console.log('📸 URL de imagen guardada:', clienteData.foto);
        } else {
            console.log('⚠️ No se recibieron archivos de imagen');
        }
        
        console.log('💾 Datos a guardar en BD:', clienteData);
        
        const nuevoCliente = await Cliente.create(clienteData);
        
        console.log('✅ Cliente creado en BD:', nuevoCliente.toJSON());
        
        // Preparar respuesta con URLs de imágenes
        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => ({
                filename: file.filename,
                url: file.publicUrl
            }));
        }
        
        const responseData = nuevoCliente.toJSON();
        responseData.imagenes = imagenes;
        
        console.log('📤 Respuesta final:', responseData);

        res.status(201).json({
            mensaje: "Cliente creado exitosamente",
            datos: responseData
        });
    } catch (error) {
        console.error('Error al crear cliente:', error);
        // Captura errores de validación de Sequelize
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al crear el cliente: ' + error.message });
    }
}

// Actualizar un cliente
async function update(req, res) {
    try {
        const id = req.params.id;
        const cliente = await Cliente.findByPk(id);

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado para actualizar' });
        }

        await cliente.update(req.body);
        
        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => file.filename);
        }

        const clienteData = cliente.toJSON();
        clienteData.imagenes = imagenes;
        
        res.status(200).json({
            mensaje: "Cliente actualizado exitosamente",
            datos: clienteData
        });
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al actualizar el cliente: ' + error.message });
    }
}

// "Eliminar" un cliente (cambiar estado a INACTIVO)
async function destroy(req, res) {
    try {
        const id = req.params.id;
        const [numFilasAfectadas] = await Cliente.update(
            { estado: 'INACTIVO' },
            { where: { id: id } }
        );

        if (numFilasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado para eliminar' });
        }

        res.status(200).json({ mensaje: `Cliente con ID ${id} fue marcado como inactivo.` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el cliente: ' + error.message });
    }
}


async function uploadImage(req, res) {
    try {
        const id = req.params.id;
        const cliente = await Cliente.findByPk(id);
        
        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }
        
        const file = req.file || (req.files && req.files[0]);
        if (!file) {
            return res.status(400).json({ mensaje: 'No se proporcionó ninguna imagen' });
        }

        // Determinar URL pública
        const publicUrl = file.publicUrl || `http://localhost:3000/uploads/clientes/${file.filename}`;

        // Actualizar el campo foto del cliente
        await cliente.update({ foto: publicUrl });

        // Recargar el cliente desde la BD para obtener los datos actualizados
        await cliente.reload();

        const imagenes = getImagesById('clientes', id);
        const clienteData = cliente.toJSON();
        clienteData.imagenes = imagenes;
        
        res.status(200).json({
            mensaje: 'Imagen subida y foto actualizada correctamente',
            datos: clienteData
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al subir la imagen: ' + error.message });
    }
}

async function deleteImage(req, res) {
    try {
        const id = req.params.id;
        const filename = req.params.filename;
        
        const cliente = await Cliente.findByPk(id);
        
        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }
        
        const eliminado = deleteImageFile('clientes', filename);
        
        if (eliminado) {
            res.status(200).json({ 
                mensaje: `Imagen ${filename} eliminada exitosamente` 
            });
        } else {
            res.status(404).json({ 
                mensaje: `Imagen ${filename} no encontrada` 
            });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la imagen: ' + error.message });
    }
}

async function getImages(req, res) {
    try {
        const id = req.params.id;
        const cliente = await Cliente.findByPk(id);
        
        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }
        
        const imagenes = getImagesById('clientes', id);
        
        res.status(200).json({
            cliente_id: id,
            imagenes: imagenes
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las imágenes: ' + error.message });
    }
}

module.exports = {
    index,
    show,
    store,
    update,
    destroy,
    uploadImage,
    deleteImage,
    getImages,
    miPortal
};
