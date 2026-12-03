import { AppError } from "../utils/AppError.js";

export class TurmasService {
  constructor(turmasRepository, cursosRepository, matriculasRepository) {
    this.repository = turmasRepository;
    this.cursosRepository = cursosRepository;
    this.matriculasRepository = matriculasRepository;
  }

  async listarTodos() {
    return this.repository.listarTodos();
  }

  async buscarPorId(id) {
    const turma = await this.repository.buscarPorId(id);
    if (!turma) throw new AppError("Turma não encontrada", 404);
    return turma;
  }

  async criar(dados) {
    const curso = await this.cursosRepository.buscarPorId(dados.cursoId);
    if (!curso) throw new AppError("Curso não encontrado", 404);
    if (!curso.ativo) {
      throw new AppError("Não é possível criar turma para um curso inativo", 422);
    }

    const jaExiste = await this.repository.buscarPorCodigoSemestre(dados.codigo, dados.semestre);
    if (jaExiste) {
      throw new AppError("Já existe uma turma com esse código neste semestre", 409);
    }

    return this.repository.criar(dados);
  }

  async atualizar(id, dados) {
    await this.buscarPorId(id);
    const curso = await this.cursosRepository.buscarPorId(dados.cursoId);
    if (!curso) throw new AppError("Curso não encontrado", 404);
    if (!curso.ativo) {
      throw new AppError("Não é possível vincular uma turma a um curso inativo", 422);
    }

    const existente = await this.repository.buscarPorCodigoSemestre(dados.codigo, dados.semestre);
    if (existente && existente.id !== id) {
      throw new AppError("Já existe uma turma com esse código neste semestre", 409);
    }

    return this.repository.atualizar(id, dados);
  }

  async remover(id) {
    await this.buscarPorId(id);
    if ((await this.repository.contarMatriculas(id)) > 0) {
      throw new AppError("Não é possível excluir uma turma que possui matrículas", 409);
    }
    return this.repository.remover(id);
  }

  async listarAlunos(turmaId) {
    await this.buscarPorId(turmaId);
    const matriculas = await this.matriculasRepository.listarPorTurma(turmaId);
    return matriculas.map((matricula) => ({
      matriculaId: matricula.id,
      situacao: matricula.situacao,
      nota: matricula.nota,
      aluno: matricula.aluno,
    }));
  }
}
