export class CursosController {
  constructor(cursosService) {
    this.cursosService = cursosService;
  }

  async listarCursos(req, res, next) {
    try {
      res.json(await this.cursosService.listarTodos());
    } catch (error) {
      next(error);
    }
  }

  async buscarCursoPorId(req, res, next) {
    try {
      const curso = await this.cursosService.buscarPorId(Number(req.params.id));
      res.json(curso);
    } catch (error) {
      next(error);
    }
  }

  async criarCurso(req, res, next) {
    try {
      const novo = await this.cursosService.criar(req.body);
      res.status(201).json(novo);
    } catch (error) {
      next(error);
    }
  }

  async atualizarCurso(req, res, next) {
    try {
      const atualizado = await this.cursosService.atualizar(Number(req.params.id), req.body);
      res.json(atualizado);
    } catch (error) {
      next(error);
    }
  }
}
