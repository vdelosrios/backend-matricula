const express = require('express');
const router = express.Router();
const { Student, Falta } = require('../models');

// Obtener todos los estudiantes
router.get('/', async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estudiantes' });
  }
});

// Crear un nuevo estudiante
router.post('/', async (req, res) => {
  try {
    const { codigo, nombre, grado } = req.body;
    const student = await Student.create({ codigo, nombre, grado });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear estudiante' });
  }
});

// Actualizar un estudiante
router.put('/:codigo', async (req, res) => {
  try {
    const { codigo } = req.params;
    const { nombre, grado } = req.body;

    const student = await Student.findByPk(codigo);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });

    student.nombre = nombre;
    student.grado = grado;
    await student.save();

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar estudiante' });
  }
});

// Eliminar un estudiante y sus faltas asociadas (CASCADE)
router.delete('/:codigo', async (req, res) => {
  try {
    const { codigo } = req.params;
    const student = await Student.findByPk(codigo);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });

    await student.destroy(); // Esto elimina también las faltas gracias a CASCADE
    res.json({ message: 'Estudiante eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar estudiante' });
  }
});

module.exports = router;
