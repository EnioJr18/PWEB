export class CursosController {
  constructor(cursosService) {
    this.cursosService = cursosService;
  }

  async listarCursos(req, resp) {
    resp.json(await this.cursosService.listarTodos());
  }

  async buscarCursoPorId(req, res) {
    const id = Number(req.params.id);
    const curso = await this.cursosService.buscarPorId(id);
    if (!curso) {
      return res.status(404).json({ error: "Curso não encontrado" });
    }
    res.json(curso);
  }

  async criarCurso(req, res) {
    try {
      const dados = req.body;
      const novo = await this.cursosService.criar(dados);
      res.status(201).json(novo);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async atualizarCurso(req, res) {
    try {
      const id = Number(req.params.id);
      const dados = req.body;
      const atualizado = await this.cursosService.atualizar(id, dados);
      res.json(atualizado);
    } catch (error) {
      const status = error.message === "Curso não encontrado" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}
