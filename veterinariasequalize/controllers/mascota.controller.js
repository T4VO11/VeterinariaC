const { Mascota } = require('../models');
const { getImagesById, deleteImage: deleteImageFile } = require('../middlewares/images.js');

async function index(req, res) {
    try {
        const mascotas = await Mascota.findAll();
//        res.json({ datos: mascotas });
        res.json({mascotas });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener mascotas: ' + error.message });
    }
}

async function show(req, res) {
    try {
        const id = req.params.id;
        const mascota = await Mascota.findByPk(id);
        if (!mascota) {
            return res.status(404).json({ mensaje: 'Mascota no encontrada' });
        }
        
        const imagenes = getImagesById('mascotas', id);
        const mascotaData = mascota.toJSON();
        mascotaData.imagenes = imagenes;
        
        res.status(200).json({ datos: mascotaData });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en la consulta: ' + error.message });
    }
}

async function store(req, res) {
    try {
        console.log('Datos recibidos:', req.body);
        console.log('Archivos recibidos:', req.files);

        // Preparar datos de la mascota
        const mascotaData = { ...req.body };

        // Si hay imágenes, guardar la URL de la primera imagen en el campo foto
        if (req.files && req.files.length > 0) {
            mascotaData.foto = req.files[0].publicUrl;
            console.log('📸 URL de imagen guardada:', mascotaData.foto);
        } else {
            console.log('⚠️ No se recibieron archivos de imagen');
        }

        console.log('💾 Datos a guardar en BD:', mascotaData);

        const nuevaMascota = await Mascota.create(mascotaData);

        console.log('✅ Mascota creada en BD:', nuevaMascota.toJSON());

        // Preparar respuesta con URLs de imágenes
        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => ({
                filename: file.filename,
                url: file.publicUrl
            }));
        }

        const responseData = nuevaMascota.toJSON();
        responseData.imagenes = imagenes;

        console.log('📤 Respuesta final:', responseData);

        res.status(201).json({
            mensaje: "Mascota creada exitosamente",
            datos: responseData
        });
    } catch (error) {
        console.error('Error al crear mascota:', error);
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al crear la mascota: ' + error.message });
    }
}

async function update(req, res) {
    try {
        const id = req.params.id;
        const mascota = await Mascota.findByPk(id);
        if (!mascota) {
            return res.status(404).json({ mensaje: 'Mascota no encontrada para actualizar' });
        }
        await mascota.update(req.body);

        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => file.filename);
        }
        
        const mascotaData = mascota.toJSON();
        mascotaData.imagenes = imagenes;

        res.status(200).json({
            mensaje: "Mascota actualizada exitosamente",
            datos: mascotaData
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la mascota: ' + error.message });
    }
}

async function destroy(req, res) {
    try {
        const id = req.params.id;
        const [numFilasAfectadas] = await Mascota.update(
            { estado: 'INACTIVO' },
            { where: { id: id } }
        );
        if (numFilasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'Mascota no encontrada' });
        }
        res.status(200).json({ mensaje: `Mascota con ID ${id} fue marcada como inactiva.` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la mascota: ' + error.message });
    }
}

async function uploadImage(req, res) {
    try {
        const id = req.params.id;
        const mascota = await Mascota.findByPk(id);
        
        if (!mascota) {
            return res.status(404).json({ mensaje: 'Mascota no encontrada' });
        }
        
        const file = req.file || (req.files && req.files[0]);
        if (!file) {
            return res.status(400).json({ mensaje: 'No se proporcionó ninguna imagen' });
        }

        // Determinar URL pública
        const publicUrl = file.publicUrl || `http://localhost:3000/uploads/mascotas/${file.filename}`;

        // Actualizar el campo foto de la mascota
        await mascota.update({ foto: publicUrl });

        // Recargar la mascota desde la BD para obtener los datos actualizados
        await mascota.reload();

        const imagenes = getImagesById('mascotas', id);
        const mascotaData = mascota.toJSON();
        mascotaData.imagenes = imagenes;
        
        res.status(200).json({
            mensaje: 'Imagen subida y foto actualizada correctamente',
            datos: mascotaData
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al subir la imagen: ' + error.message });
    }
}

async function deleteImage(req, res) {
    try {
        const id = req.params.id;
        const filename = req.params.filename;
        
        const mascota = await Mascota.findByPk(id);
        
        if (!mascota) {
            return res.status(404).json({ mensaje: 'Mascota no encontrada' });
        }
        
        const eliminado = deleteImageFile('mascotas', filename);
        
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
        const mascota = await Mascota.findByPk(id);
        
        if (!mascota) {
            return res.status(404).json({ mensaje: 'Mascota no encontrada' });
        }
        
        const imagenes = getImagesById('mascotas', id);
        
        res.status(200).json({
            mascota_id: id,
            imagenes: imagenes
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las imágenes: ' + error.message });
    }
}

module.exports = { index, show, store, update, destroy, uploadImage, deleteImage, getImages };