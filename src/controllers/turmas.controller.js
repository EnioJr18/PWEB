export class TurmasController {
  constructor(service) {
    this.service = service;
    this.listar = this.listar.bind(this);
    this.criar = this.criar.bind(this);
  }
  async listar(req, res, next) {
    try {
      res.json(await this.service.listarTodos());
    } catch (e) {
      next(e);
    }
  }
  async criar(req, res, next) {
    try {
      res.status(201).json(await this.service.criar(req.body));
    } catch (e) {
      next(e);
    }
  }
}
