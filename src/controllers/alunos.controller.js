export class AlunosController {
  constructor(service) {
    this.service = service;
  }

  async listar(req, res, next) {
    try {
      res.json(await this.service.listarTodos());
    } catch (error) {
      next(error);
    }
  }

  async buscarPorId(req, res, next) {
    try {
      res.json(await this.service.buscarPorId(Number(req.params.id)));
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

  async listarTurmas(req, res, next) {
    try {
      res.json(await this.service.listarTurmas(Number(req.params.id)));
    } catch (error) {
      next(error);
    }
  }
}
