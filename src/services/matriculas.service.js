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
    if (!aluno) throw Object.assign(new Error("Aluno não encontrado"), { statusCode: 404 });

    const turma = await this.turmasRepository.buscarPorId(dados.turmaId);
    if (!turma) throw Object.assign(new Error("Turma não encontrada"), { statusCode: 404 });
    if (!turma.curso.ativo) {
      throw Object.assign(new Error("Não é possível matricular em turma de curso inativo"), { statusCode: 422 });
    }

    if (await this.repository.buscarPorAlunoTurma(dados.alunoId, dados.turmaId)) {
      throw Object.assign(new Error("Aluno já matriculado nesta turma"), { statusCode: 409 });
    }

    const ativas = await this.repository.contarAtivasNaTurma(dados.turmaId);
    if (ativas >= turma.vagas) {
      throw Object.assign(new Error("Turma sem vagas disponíveis"), { statusCode: 422 });
    }

    return this.repository.criar({
      alunoId: dados.alunoId,
      turmaId: dados.turmaId,
      nota: dados.nota ?? null,
    });
  }

  async lancarNota(id, { nota, situacao }) {
    const matricula = await this.repository.buscarPorId(id);
    if (!matricula) throw Object.assign(new Error("Matrícula não encontrada"), { statusCode: 404 });

    if (matricula.situacao === "TRANCADO") {
      throw Object.assign(new Error("Não é possível lançar nota em matrícula trancada"), { statusCode: 422 });
    }
    if (situacao !== undefined && !SITUACOES.includes(situacao)) {
      throw Object.assign(new Error("Situação da matrícula inválida"), { statusCode: 400 });
    }

    const novaSituacao = situacao ?? matricula.situacao;
    const notaFinal = nota ?? matricula.nota;
    if (novaSituacao === "APROVADO" && (notaFinal ?? 0) < 6) {
      throw Object.assign(new Error("Aprovação exige nota maior ou igual a 6"), { statusCode: 422 });
    }

    return this.repository.atualizar(id, { nota: notaFinal, situacao: novaSituacao });
  }
}
