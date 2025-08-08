const express = require("express");
const path = require("path");
const app = express();
const cors = require("cors");
const tarefaRoutes = require("./public/routes/tarefaRoutes");
const sequelize = require("./database/db");

app.use(cors());
app.use(express.json());

// Servir arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, "public")));

// Rota raiz serve o arquivo index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Rotas da API
app.use('/tarefas', tarefaRoutes);

// Sincroniza banco e inicia servidor
sequelize.sync()
  .then(() => {
    console.log('Banco de dados sincronizado com sucesso');
    app.listen(3000, () => {
      console.log('Servidor rodando em http://localhost:3000');
    });
  })
  .catch((error) => {
    console.error('Erro ao conectar ao banco de dados: ', error);
  });
