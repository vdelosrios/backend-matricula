module.exports = (sequelize, DataTypes) => {
  const Falta = sequelize.define('Falta', {
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.STRING,
    },
    studentCodigo: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: 'Students',
        key: 'codigo',    // referencia al campo 'codigo' (string)
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
  });

  Falta.associate = (models) => {
    Falta.belongsTo(models.Student, {
      foreignKey: 'studentCodigo',
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
  };

  return Falta;
};
