export class TurmasService {
  constructor(turmasRepository, cursosRepository) {
    this.repository = turmasRepository;
    this.cursosRepository = cursosRepository;
  }

  async listarTodos() {
    return this.repository.listarTodos();
  }

  async criar(dados) {
    const curso = await this.cursosRepository.buscarPorId(dados.cursoId);
    if (!curso) throw new Error("Curso não encontrado", 404);
    if (!curso.ativo)
      throw new Error("Não é possível criar turma para um curso inativo", 422);
    const jaExiste = await this.repository.buscarPorCodigoSemestre(
      dados.codigo,
      dados.semestre,
    );
    if (jaExiste)
      throw new Error(
        "Já existe uma turma com esse código neste semestre",
        409,
      );
    return this.repository.criar(dados);
  }
}
