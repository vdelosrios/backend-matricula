const db = require('../models');

exports.changePassword = async (req, res) => {
  try {
    const user = await db.User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    const { newPassword } = req.body;
    if (!newPassword) return res.status(400).json({ message: 'Nueva contraseña requerida' });

    // Asignar y guardar (el hook se activa correctamente)
    user.set('password', newPassword);
    await user.save();

    res.json({ message: 'Contraseña actualizada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al cambiar contraseña' });
  }
};


exports.getAllUsers = async (req, res) => {
  const users = await db.User.findAll({ attributes: { exclude: ['password'] } });
  res.json(users);
};

exports.updateUser = async (req, res) => {
  try {
    const user = await db.User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    // Separar contraseña si viene en el body
    const { password, ...otherFields } = req.body;

    await user.update(otherFields); // actualiza name, email, role, etc.

    if (password) {
      user.set('password', password); // esto sí activa el hook
      await user.save();
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar usuario' });
  }
};


exports.deleteUser = async (req, res) => {
  try {
    const user = await db.User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    await user.destroy();
    res.json({ message: 'Usuario eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar usuario' });
  }
};
