const { Producto } = require('../models');
const { getImagesById, deleteImage: deleteImageFile } = require('../middlewares/images.js');

async function index(req, res) {
    try {
        const productos = await Producto.findAll();
//        res.json({ datos: productos });
        res.json({ productos });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener productos: ' + error.message });
    }
}

async function show(req, res) {
    try {
        const id = req.params.id;
        const producto = await Producto.findByPk(id);
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        
        const imagenes = getImagesById('productos', id);
        const productoData = producto.toJSON();
        productoData.imagenes = imagenes;
        
        res.status(200).json({ datos: productoData });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en la consulta: ' + error.message });
    }
}

async function store(req, res) {
    try {
        console.log('Datos recibidos:', req.body);
        console.log('Archivos recibidos:', req.files);

        // Preparar datos del producto
        const productoData = { 
            ...req.body,
            precio: parseFloat(req.body.precio),
            stock: parseInt(req.body.stock)
        };

        // Si hay imágenes, guardar la URL de la primera imagen en el campo imagen
        if (req.files && req.files.length > 0) {
            productoData.imagen = req.files[0].publicUrl;
            console.log('📸 URL de imagen guardada:', productoData.imagen);
        } else {
            console.log('⚠️ No se recibieron archivos de imagen');
        }

        console.log('💾 Datos a guardar en BD:', productoData);

        const nuevoProducto = await Producto.create(productoData);

        console.log('✅ Producto creado en BD:', nuevoProducto.toJSON());

        // Preparar respuesta con URLs de imágenes
        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => ({
                filename: file.filename,
                url: file.publicUrl
            }));
        }

        const responseData = nuevoProducto.toJSON();
        responseData.imagenes = imagenes;

        console.log('📤 Respuesta final:', responseData);

        res.status(201).json({
            mensaje: "Producto creado exitosamente",
            datos: responseData
        });
    } catch (error) {
        console.error('Error al crear producto:', error);
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al crear el producto: ' + error.message });
    }
}

async function update(req, res) {
    try {
        const id = req.params.id;
        const producto = await Producto.findByPk(id);
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado para actualizar' });
        }
        await producto.update(req.body);

        let imagenes = [];
        if (req.files && req.files.length > 0) {
            imagenes = req.files.map(file => file.filename);
        }
        
        const productoData = producto.toJSON();
        productoData.imagenes = imagenes;

        res.status(200).json({
            mensaje: "Producto actualizado exitosamente",
            datos: productoData
        });
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al actualizar el producto: ' + error.message });
    }
}

async function destroy(req, res) {
    try {
        const id = req.params.id;
        const [numFilasAfectadas] = await Producto.update(
            { estado: 'INACTIVO' },
            { where: { id: id } }
        );
        if (numFilasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        res.status(200).json({ mensaje: `Producto con ID ${id} fue marcado como inactivo.` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al inactivar el producto: ' + error.message });
    }
}

async function uploadImages(req, res) {
    try {
        const id = req.params.id;
        const producto = await Producto.findByPk(id);
        
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        
        const file = req.file || (req.files && req.files[0]);
        if (!file) {
            return res.status(400).json({ mensaje: 'No se proporcionó ninguna imagen' });
        }

        // Determinar URL pública
        const publicUrl = file.publicUrl || `http://localhost:3000/uploads/productos/${file.filename}`;

        // Actualizar el campo imagen/foto del producto
        await producto.update({ imagen: publicUrl, foto: publicUrl });

        // Recargar el producto desde la BD para obtener los datos actualizados
        await producto.reload();

        const imagenes = getImagesById('productos', id);
        const productoData = producto.toJSON();
        productoData.imagenes = imagenes;
        
        res.status(200).json({
            mensaje: 'Imagen subida y foto actualizada correctamente',
            datos: productoData
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al subir la imagen: ' + error.message });
    }
}

async function deleteImage(req, res) {
    try {
        const id = req.params.id;
        const filename = req.params.filename;
        
        const producto = await Producto.findByPk(id);
        
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        
        const eliminado = deleteImageFile('productos', filename);
        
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
        const producto = await Producto.findByPk(id);
        
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        
        const imagenes = getImagesById('productos', id);
        
        res.status(200).json({
            producto_id: id,
            imagenes: imagenes
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las imágenes: ' + error.message });
    }
}

module.exports = { index, show, store, update, destroy, uploadImages, deleteImage, getImages };