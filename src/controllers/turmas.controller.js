export class TurmasController {
  constructor(service) {
    this.service = service;
    this.listar = this.listar.bind(this);
    this.criar = this.criar.bind(this);
    this.listarAlunos = this.listarAlunos.bind(this);
  }

  async listar(req, res, next) {
    try {
      res.json(await this.service.listarTodos());
    } catch (error) {
      next(error);
    }
  }

  async criar(req, res, next) {
    try {
      res.status(201).json(await this.service.criar(req.body));
    } catch (error) {
      next(error);
    }
  }

  async listarAlunos(req, res, next) {
    try {
      const turmaId = Number(req.params.id);
      res.json(await this.service.listarAlunos(turmaId));
    } catch (error) {
      next(error);
    }
  }
}
