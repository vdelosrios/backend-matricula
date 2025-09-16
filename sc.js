const db = require('./models');

async function createAdmin() {
  await db.sequelize.sync();

  const admin = await db.User.create({
    name: 'Camilo Lerma',
    email: 'kamiilermald@gmail.com',
    password: 'Juanler14',
    role: 'admin'  // aquí sí puede ser admin
  });

  console.log('Usuario admin creado:', admin.toJSON());
  process.exit();
}

createAdmin();
