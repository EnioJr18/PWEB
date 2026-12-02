import { cursos as sementeCursos } from "../dados/cursos.js";

export class CursosRepository {
  constructor() {
    this.cursos = [...sementeCursos];
    this.proximoID = this.cursos.reduce((m, c) => Math.max(m, c.id), 0) + 1;
  }

  async listarTodos() {
    return this.cursos;
  }

  async buscarPorId(id) {
    return this.cursos.find((c) => c.id === id) ?? null;
  }

  async buscarPorNome(nome) {
    const alvo = nome.trim().toLowerCase();
    return (
      this.cursos.find((c) => c.nome.trim().toLowerCase() === alvo) ?? null
    );
  }

  async criar(dados) {
    const novo = { id: this.proximoID++, ...dados };
    this.cursos.push(novo);
    return novo;
  }

  async atualizar(id, dados) {
    const index = this.cursos.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error("Curso não encontrado");
    }
    this.cursos[index] = { id, ...dados };
    return this.cursos[index];
  }
}
