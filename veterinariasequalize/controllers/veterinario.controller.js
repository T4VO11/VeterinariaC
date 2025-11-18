const { Veterinario } = require('../models');
const { getImagesById, deleteImage: deleteImageFile } = require('../middlewares/images.js');

async function index(req, res) {
    try {
        const veterinarios = await Veterinario.findAll();
//        res.json({ datos: veterinarios });
        res.json({veterinarios: veterinarios });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener veterinarios: ' + error.message });
    }
}

async function show(req, res) {
    try {
        const id = req.params.id;
        const veterinario = await Veterinario.findByPk(id);
        if (!veterinario) {
            return res.status(404).json({ mensaje: 'Veterinario no encontrado' });
        }
        
        const imagenes = getImagesById('veterinarios', id);
        const vetData = veterinario.toJSON();
        vetData.imagenes = imagenes;
        
        res.status(200).json({ datos: vetData });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en la consulta: ' + error.message });
    }
}

async function store(req, res) {
    try {
        console.log('Datos recibidos:', req.body);
        console.log('Archivos recibidos:', req.files);

        // Preparar datos del veterinario
        const veterinarioData = { ...req.body };

        // Si hay imágenes, guardar la URL de la primera imagen en el campo foto
        if (req.files && req.files.length > 0) {
            veterinarioData.foto = req.files[0].publicUrl;
            console.log('📸 URL de imagen guardada:', veterinarioData.foto);
        } else {
            console.log('⚠️ No se recibieron archivos de imagen');
        }

        console.log('💾 Datos a guardar en BD:', veterinarioData);

        const nuevoVeterinario = await Veterinario.create(veterinarioData);

        console.log('✅ Veterinario creado en BD:', nuevoVeterinario.toJSON());

        // Preparar respuesta con URLs de imágenes
        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => ({
                filename: file.filename,
                url: file.publicUrl
            }));
        }

        const responseData = nuevoVeterinario.toJSON();
        responseData.imagenes = imagenes;

        console.log('📤 Respuesta final:', responseData);

        res.status(201).json({
            mensaje: "Veterinario creado exitosamente",
            datos: responseData
        });
    } catch (error) {
        console.error('Error al crear veterinario:', error);
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al crear el veterinario: ' + error.message });
    }
}

async function update(req, res) {
    try {
        const id = req.params.id;
        const veterinario = await Veterinario.findByPk(id);
        if (!veterinario) {
            return res.status(404).json({ mensaje: 'Veterinario no encontrado para actualizar' });
        }
        await veterinario.update(req.body);

        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => file.filename);
        }
        
        const vetData = veterinario.toJSON();
        vetData.imagenes = imagenes;

        res.status(200).json({
            mensaje: "Veterinario actualizado exitosamente",
            datos: vetData
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el veterinario: ' + error.message });
    }
}

async function destroy(req, res) {
    try {
        const id = req.params.id;
        const [numFilasAfectadas] = await Veterinario.update(
            { estado: 'INACTIVO' },
            { where: { id: id } }
        );
        if (numFilasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'Veterinario no encontrado' });
        }
        res.status(200).json({ mensaje: `Veterinario con ID ${id} fue marcado como inactivo.` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el veterinario: ' + error.message });
    }
}

async function uploadImage(req, res) {
    try {
        const id = req.params.id;
        const veterinario = await Veterinario.findByPk(id);
        
        if (!veterinario) {
            return res.status(404).json({ mensaje: 'Veterinario no encontrado' });
        }
        
        const file = req.file || (req.files && req.files[0]);
        if (!file) {
            return res.status(400).json({ mensaje: 'No se proporcionó ninguna imagen' });
        }

        // Determinar URL pública
        const publicUrl = file.publicUrl || `http://localhost:3000/uploads/veterinarios/${file.filename}`;

        // Actualizar el campo foto del veterinario
        await veterinario.update({ foto: publicUrl });

        // Recargar el veterinario desde la BD para obtener los datos actualizados
        await veterinario.reload();

        const imagenes = getImagesById('veterinarios', id);
        const veterinarioData = veterinario.toJSON();
        veterinarioData.imagenes = imagenes;
        
        res.status(200).json({
            mensaje: 'Imagen subida y foto actualizada correctamente',
            datos: veterinarioData
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al subir la imagen: ' + error.message });
    }
}

async function deleteImage(req, res) {
    try {
        const id = req.params.id;
        const filename = req.params.filename;
        
        const veterinario = await Veterinario.findByPk(id);
        
        if (!veterinario) {
            return res.status(404).json({ mensaje: 'Veterinario no encontrado' });
        }
        
        const eliminado = deleteImageFile('veterinarios', filename);
        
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
        const veterinario = await Veterinario.findByPk(id);
        
        if (!veterinario) {
            return res.status(404).json({ mensaje: 'Veterinario no encontrado' });
        }
        
        const imagenes = getImagesById('veterinarios', id);
        
        res.status(200).json({
            veterinario_id: id,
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
    getImages 
};