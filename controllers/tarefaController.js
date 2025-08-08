const Tarefa = require("../models/Tarefa");

module.exports = {
  listar: async (req, res) => {
    try {
      const tarefas = await Tarefa.findAll();
      res.json(tarefas);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar tarefas" });
    }
  },

  criar: async (req, res) => {
    try {
      const { titulo, descricao } = req.body;
      const novaTarefa = await Tarefa.create({
        titulo,
        descricao,
        concluido: false,
      });
      res.status(201).json(novaTarefa);
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar tarefa" });
    }
  },

  alterarStatus: async (req, res) => {
    try {
      const { id } = req.params;
      const tarefa = await Tarefa.findByPk(id);
      if (!tarefa) return res.status(404).json({ error: "Tarefa não encontrada" });

      tarefa.concluido = !tarefa.concluido;
      await tarefa.save();

      res.json(tarefa);
    } catch (error) {
      res.status(500).json({ error: "Erro ao alterar status da tarefa" });
    }
  },

  remover: async (req, res) => {
    try {
      const { id } = req.params;
      const tarefa = await Tarefa.findByPk(id);
      if (!tarefa) return res.status(404).json({ error: "Tarefa não encontrada" });

      await tarefa.destroy();
      res.json({ message: "Tarefa removida com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao remover tarefa" });
    }
  },
};
