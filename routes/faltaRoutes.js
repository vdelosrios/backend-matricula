const express = require('express');
const router = express.Router();
const { Falta, Student } = require('../models');

// Obtener todas las faltas (opcional: filtrar por studentCodigo)
router.get('/', async (req, res) => {
  try {
    const { studentCodigo } = req.query;
    const query = studentCodigo ? { where: { studentCodigo } } : {};
    const faltas = await Falta.findAll(query);
    res.json(faltas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener faltas' });
  }
});

// Crear una falta para un estudiante
router.post('/', async (req, res) => {
  try {
    const { fecha, studentCodigo, descripcion } = req.body;

    // Verificar que el estudiante exista
    const student = await Student.findByPk(studentCodigo);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });

    const falta = await Falta.create({ fecha, studentCodigo, descripcion });
    res.status(201).json(falta);
  } catch (error) {
    console.error('Error al crear falta:', error);
    res.status(500).json({ message: 'Error al crear falta' });
  }
});

// Actualizar falta
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha, descripcion } = req.body;

    const falta = await Falta.findByPk(id);
    if (!falta) return res.status(404).json({ message: 'Falta no encontrada' });

    falta.fecha = fecha;
    falta.descripcion = descripcion;
    await falta.save();

    res.json(falta);
  } catch (error) {
    console.error('Error al actualizar falta:', error);
    res.status(500).json({ message: 'Error al actualizar falta' });
  }
});


// Eliminar falta
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const falta = await Falta.findByPk(id);
    if (!falta) return res.status(404).json({ message: 'Falta no encontrada' });

    await falta.destroy();
    res.json({ message: 'Falta eliminada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar falta' });
  }
});

module.exports = router;
