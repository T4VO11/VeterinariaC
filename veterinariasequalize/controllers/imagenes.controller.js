const { getImagesById, getImagesByTable, deleteImage, serveImage } = require('../middlewares/images.js');
const path = require('path');

// Función genérica para servir imágenes
async function getImage(req, res) {
    try {
        const { table, filename } = req.params;
        const imagePath = path.join(__dirname, '..', '..', 'uploads', table, filename);
        
        res.sendFile(imagePath);
    } catch (error) {
        res.status(500).json({ 
            error: 'Error al servir la imagen',
            message: error.message 
        });
    }
}

// Función para obtener todas las imágenes de una tabla
async function getTableImages(req, res) {
    try {
        const { table } = req.params;
        const imagenes = getImagesByTable(table);
        
        res.status(200).json({
            datos: {
                tabla: table,
                imagenes: imagenes
            }
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error al obtener imágenes',
            message: error.message 
        });
    }
}

// Función para obtener imágenes por ID de registro
async function getRecordImages(req, res) {
    try {
        const { table, id } = req.params;
        const imagenes = getImagesById(table, id);
        
        res.status(200).json({
            datos: {
                tabla: table,
                id: id,
                imagenes: imagenes
            }
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error al obtener imágenes',
            message: error.message 
        });
    }
}

// Función para eliminar imagen
async function removeImage(req, res) {
    try {
        const { table, filename } = req.params;
        
        const deleted = deleteImage(table, filename);
        
        if (deleted) {
            res.status(200).json({
                mensaje: 'Imagen eliminada exitosamente'
            });
        } else {
            res.status(404).json({
                mensaje: 'Imagen no encontrada'
            });
        }
    } catch (error) {
        res.status(500).json({ 
            error: 'Error al eliminar imagen',
            message: error.message 
        });
    }
}

module.exports = {
    getImage,
    getTableImages,
    getRecordImages,
    removeImage
};

