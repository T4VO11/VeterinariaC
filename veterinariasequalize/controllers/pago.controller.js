const { Pago } = require('../models');

// Obtener todos los pagos
async function index(req, res) {
    try {
        const pagos = await Pago.findAll();
        res.json({ datos: pagos });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los pagos: ' + error.message });
    }
}

// Obtener un pago por ID
async function show(req, res) {
    try {
        const id = req.params.id;
        const pago = await Pago.findByPk(id);
        if (!pago) {
            return res.status(404).json({ mensaje: 'Pago no encontrado' });
        }
        res.status(200).json({ datos: pago });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en la consulta: ' + error.message });
    }
}

// Crear un nuevo pago
async function store(req, res) {
    try {
        const nuevoPago = await Pago.create(req.body);
        res.status(201).json({
            mensaje: "Pago creado exitosamente",
            datos: nuevoPago
        });
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al crear el pago: ' + error.message });
    }
}

// Actualizar un pago
async function update(req, res) {
    try {
        const id = req.params.id;
        const pago = await Pago.findByPk(id);
        if (!pago) {
            return res.status(404).json({ mensaje: 'Pago no encontrado para actualizar' });
        }
        await pago.update(req.body);
        res.status(200).json({
            mensaje: "Pago actualizado exitosamente",
            datos: pago
        });
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            const errores = error.errors.map(err => ({ [err.path]: err.message }));
            return res.status(422).json({ errores });
        }
        res.status(500).json({ mensaje: 'Error al actualizar el pago: ' + error.message });
    }
}

// Eliminar un pago
async function destroy(req, res) {
    try {
        const id = req.params.id;
        const numFilasEliminadas = await Pago.destroy({
            where: { id_pago: id }
        });
        if (numFilasEliminadas === 0) {
            return res.status(404).json({ mensaje: 'Pago no encontrado para eliminar' });
        }
        res.status(200).json({ mensaje: `Pago con ID ${id} fue eliminado.` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el pago: ' + error.message });
    }
}

module.exports = {
    index,
    show,
    store,
    update,
    destroy
};