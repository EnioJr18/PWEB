export class CursosService {
  constructor(cursosRepository) {
    this.cursosRepository = cursosRepository;
  }

  async listarTodos() {
    return this.cursosRepository.listarTodos();
  }

  async listarComTurmas() {
    return this.cursosRepository.listarComTurmas();
  }

  async buscarPorId(id) {
    const curso = await this.cursosRepository.buscarPorId(id);
    if (!curso) throw Object.assign(new Error("Curso não encontrado"), { statusCode: 404 });
    return curso;
  }

  async buscarPorNome(nome) {
    return this.cursosRepository.buscarPorNome(nome);
  }

  async criar(dados) {
    if (await this.cursosRepository.buscarPorNome(dados.nome)) {
      throw Object.assign(new Error(`Já existe um curso com esse nome`), { statusCode: 409 });
    }
    if (dados.ativo && dados.preco === 0) {
      throw Object.assign(new Error("Curso ativo não pode ter preço zero"), { statusCode: 422 });
    }
    return this.cursosRepository.criar(dados);
  }

  async atualizar(id, dados) {
    const curso = await this.buscarPorId(id);

    if (dados.nome && dados.nome.trim().toLowerCase() !== curso.nome.trim().toLowerCase()) {
      const existente = await this.cursosRepository.buscarPorNome(dados.nome);
      if (existente) throw Object.assign(new Error("Já existe um curso com esse nome"), { statusCode: 409 });
    }

    if (dados.ativo === false && (await this.cursosRepository.contarTurmas(id)) > 0) {
      throw Object.assign(new Error("Não é possível desativar um curso que já tem turmas"), { statusCode: 422 });
    }

    const ativoFinal = dados.ativo ?? curso.ativo;
    const precoFinal = dados.preco ?? curso.preco;
    if (ativoFinal && precoFinal === 0) {
      throw Object.assign(new Error("Curso ativo não pode ter preço zero"), { statusCode: 422 });
    }

    return this.cursosRepository.atualizar(id, dados);
  }

  async remover(id) {
    await this.buscarPorId(id);
    if ((await this.cursosRepository.contarTurmas(id)) > 0) {
      throw Object.assign(new Error("Não é possível excluir um curso com turmas"), { statusCode: 409 });
    }
    return this.cursosRepository.remover(id);
  }
}
