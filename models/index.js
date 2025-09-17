const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false,
    family: 4, // 👈 fuerza uso de IPv4 en lugar de IPv6
  },
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importar modelos
db.User = require('./user')(sequelize, Sequelize);
db.Student = require('./student')(sequelize, Sequelize);
db.Falta = require('./falta')(sequelize, Sequelize);

// Asociaciones
db.Student.hasMany(db.Falta, {
  foreignKey: 'studentCodigo',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
});

db.Falta.belongsTo(db.Student, {
  foreignKey: 'studentCodigo',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
});

module.exports = db;



