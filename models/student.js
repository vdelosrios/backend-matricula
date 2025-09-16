module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    codigo: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    grado: {
      type: DataTypes.STRING,
      allowNull: false,
    }
  });

  Student.associate = (models) => {
    Student.hasMany(models.Falta, {
      foreignKey: 'studentCodigo',
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
  };

  return Student;
};
