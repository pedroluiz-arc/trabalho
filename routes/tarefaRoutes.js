const express = require("express");
const router = express.Router();
const controller = require("../../controllers/tarefaController");

// Listar todas as tarefas
router.get("/", controller.listar);

// Criar uma tarefa nova
router.post("/", controller.criar);

// Alterar status da tarefa (toggle concluído)
router.patch("/:id/status", controller.alterarStatus);

// Remover tarefa pelo id
router.delete("/:id", controller.remover);

module.exports = router;
