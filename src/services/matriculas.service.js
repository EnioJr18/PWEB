import { AppError } from "../utils/AppError.js";

const SITUACOES = ["CURSANDO", "APROVADO", "REPROVADO", "TRANCADO"];

export class MatriculasService {
  constructor(matriculasRepository, alunosRepository, turmasRepository) {
    this.repository = matriculasRepository;
    this.alunosRepository = alunosRepository;
    this.turmasRepository = turmasRepository;
  }

  async listarTodas() {
    return this.repository.listarTodas();
  }

  async criar(dados) {
    const aluno = await this.alunosRepository.buscarPorId(dados.alunoId);
    if (!aluno) throw new AppError("Aluno não encontrado", 404);

    const turma = await this.turmasRepository.buscarPorId(dados.turmaId);
    if (!turma) throw new AppError("Turma não encontrada", 404);
    if (!turma.curso.ativo) {
      throw new AppError("Não é possível matricular em turma de curso inativo", 422);
    }

    if (await this.repository.buscarPorAlunoTurma(dados.alunoId, dados.turmaId)) {
      throw new AppError("Aluno já matriculado nesta turma", 409);
    }

    const ativas = await this.repository.contarAtivasNaTurma(dados.turmaId);
    if (ativas >= turma.vagas) {
      throw new AppError("Turma sem vagas disponíveis", 422);
    }

    return this.repository.criar({
      alunoId: dados.alunoId,
      turmaId: dados.turmaId,
      nota: dados.nota ?? null,
    });
  }

  async lancarNota(id, { nota, situacao }) {
    const matricula = await this.repository.buscarPorId(id);
    if (!matricula) throw new AppError("Matrícula não encontrada", 404);

    if (matricula.situacao === "TRANCADO") {
      throw new AppError("Não é possível lançar nota em matrícula trancada", 422);
    }
    if (situacao !== undefined && !SITUACOES.includes(situacao)) {
      throw new AppError("Situação da matrícula inválida", 400);
    }

    const novaSituacao = situacao ?? matricula.situacao;
    const notaFinal = nota ?? matricula.nota;
    if (novaSituacao === "APROVADO" && (notaFinal ?? 0) < 6) {
      throw new AppError("Aprovação exige nota maior ou igual a 6", 422);
    }

    return this.repository.atualizar(id, { nota: notaFinal, situacao: novaSituacao });
  }
}
