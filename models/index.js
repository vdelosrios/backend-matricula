const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    port: process.env.DB_PORT,
    logging: false,
    dialectOptions: {
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    },
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importar modelos
db.User = require('./user')(sequelize, Sequelize);
db.Student = require('./student')(sequelize, Sequelize);
db.Falta = require('./falta')(sequelize, Sequelize);

// Definir asociaciones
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

