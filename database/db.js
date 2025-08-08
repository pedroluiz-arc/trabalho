const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("cadastro_tarefas", "tarefas_user", "123456", {
  host: "localhost",
  dialect: "mysql",
  logging: false, // só pra não poluir o console
});

module.exports = sequelize;
