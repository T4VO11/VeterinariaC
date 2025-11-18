const { Historial, Mascota, Veterinario } = require('../models');

// Obtener todos los historiales
async function index(req, res) {
    try {
        const historiales = await Historial.findAll({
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
            ]
        });
        res.json({ datos: historiales });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener historiales: ' + error.message });
    }
}

// Obtener un historial por ID
async function show(req, res) {
    try {
        const id = req.params.id;
        const historial = await Historial.findByPk(id, {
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
            ]
        });
        if (!historial) {
            return res.status(404).json({ mensaje: 'Historial no encontrado' });
        }
        res.status(200).json({ datos: historial });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en la consulta: ' + error.message });
    }
}

// Crear un nuevo historial
async function store(req, res) {
    try {
        const nuevoHistorial = await Historial.create(req.body);
        res.status(201).json({
            mensaje: "Historial clínico creado exitosamente",
            datos: nuevoHistorial
        });
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al crear el historial: ' + error.message });
    }
}

// Actualizar un historial
async function update(req, res) {
    try {
        const id = req.params.id;
        const historial = await Historial.findByPk(id);
        if (!historial) {
            return res.status(404).json({ mensaje: 'Historial no encontrado para actualizar' });
        }
        await historial.update(req.body);
        res.status(200).json({
            mensaje: "Historial clínico actualizado exitosamente",
            datos: historial
        });
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al actualizar el historial: ' + error.message });
    }
}

// Eliminar un historial
async function destroy(req, res) {
    try {
        const id = req.params.id;
        const numFilasEliminadas = await Historial.destroy({
            where: { id: id }
        });
        if (numFilasEliminadas === 0) {
            return res.status(404).json({ mensaje: 'Historial no encontrado para eliminar' });
        }
        res.status(200).json({ mensaje: `Historial con ID ${id} fue eliminado.` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el historial: ' + error.message });
    }
}

module.exports = {
    index,
    show,
    store,
    update,
    destroy
};