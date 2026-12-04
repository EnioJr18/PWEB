export class AlunosService {
  constructor(repository, matriculasRepository) {
    this.repository = repository;
    this.matriculasRepository = matriculasRepository;
  }

  async listarTodos() {
    return this.repository.listarTodos();
  }

  async buscarPorId(id) {
    const aluno = await this.repository.buscarPorId(id);
    if (!aluno) throw Object.assign(new Error("Aluno não encontrado"), { statusCode: 404 });
    return aluno;
  }

  async criar(dados) {
    if (await this.repository.buscarPorEmail(dados.email)) {
      throw Object.assign(new Error("Já existe um aluno com esse e-mail"), { statusCode: 409 });
    }
    if (await this.repository.buscarPorMatricula(dados.matricula)) {
      throw Object.assign(new Error("Já existe um aluno com essa matrícula"), { statusCode: 409 });
    }
    return this.repository.criar(dados);
  }

  async atualizar(id, dados) {
    const aluno = await this.buscarPorId(id);

    if (dados.email && dados.email.toLowerCase() !== aluno.email.toLowerCase()) {
      if (await this.repository.buscarPorEmail(dados.email)) {
        throw Object.assign(new Error("Já existe um aluno com esse e-mail"), { statusCode: 409 });
      }
    }
    if (dados.matricula && dados.matricula !== aluno.matricula) {
      if (await this.repository.buscarPorMatricula(dados.matricula)) {
        throw Object.assign(new Error("Já existe um aluno com essa matrícula"), { statusCode: 409 });
      }
    }

    return this.repository.atualizar(id, dados);
  }

  async remover(id) {
    await this.buscarPorId(id);
    if ((await this.repository.contarMatriculas(id)) > 0) {
      throw Object.assign(new Error("Não é possível excluir um aluno que possui matrículas"), { statusCode: 409 });
    }
    return this.repository.remover(id);
  }

  async listarTurmas(id) {
    await this.buscarPorId(id);
    const matriculas = await this.matriculasRepository.listarPorAluno(id);
    return matriculas.map((matricula) => ({
      matriculaId: matricula.id,
      situacao: matricula.situacao,
      nota: matricula.nota,
      turma: matricula.turma,
    }));
  }
}
