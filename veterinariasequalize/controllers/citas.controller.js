const { Cita } = require('../models');
//obtiene todas las citas
async function index(req, res) {
    try {
        const citas = await Cita.findAll(); //equivalente a SELECT * FROM citas
        //res.status(200).json({ datos: citas });
        res.status(200).json({citas });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las citas: ' + error.message });
    }
}

// Obtener una cita por su ID
async function show(req, res) {
    try {
        const id = req.params.id;
        const cita = await Cita.findByPk(id); //equivalente a SELECT * FROM citas WHERE id_cita = ?

        if (!cita) {
            return res.status(404).json({ mensaje: 'Cita no encontrada' });
        }

        res.status(200).json({ datos: cita });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en la consulta: ' + error.message });
    }
}

// Crear una nueva cita
async function store(req, res) {
    try {
        const nuevaCita = await Cita.create(req.body); //equivalente a INSERT INTO citas  VALUES

        res.status(201).json({
            mensaje: "Cita creada exitosamente",
            datos: nuevaCita
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear la cita: ' + error.message });
    }
}

// Actualizar una cita existente
async function update(req, res) {
    try {
        const id = req.params.id;
        const cita = await Cita.findByPk(id);

        if (!cita) {
            return res.status(404).json({ mensaje: 'Cita no encontrada para actualizar' });
        }

        await cita.update(req.body); //equivalente a UPDATE citas SET WHERE id_cita = ?

        res.status(200).json({
            mensaje: "Cita actualizada exitosamente",
            datos: cita 
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar la cita: ' + error.message });
    }
}

async function destroy(req, res) {
    try {
        const id = req.params.id;
        const [numFilasAfectadas] = await Cita.update(
            { estado: 'CANCELADA' }, 
            { where: { id: id } } 
        );

        if (numFilasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'Cita no encontrada para cancelar' });
        }

        res.status(200).json({ mensaje: `Cita con ID ${id} fue cancelada.` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al cancelar la cita: ' + error.message });
    }
}

module.exports = {
    index,
    show,
    store,
    update,
    destroy
};