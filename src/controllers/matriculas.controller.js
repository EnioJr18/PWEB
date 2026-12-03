export class MatriculasController {
  constructor(service) {
    this.service = service;
  }

  async criar(req, res, next) {
    try {
      res.status(201).json(await this.service.criar(req.body));
    } catch (error) {
      next(error);
    }
  }

  async lancarNota(req, res, next) {
    try {
      const id = Number(req.params.id);
      res.json(await this.service.lancarNota(id, req.body));
    } catch (error) {
      next(error);
    }
  }
}
