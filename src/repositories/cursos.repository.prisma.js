import { prisma } from "../config/database.js";

export class CursosRepositoryPrisma {
  async listarTodos() {
    return await prisma.curso.findMany();
  }

  async buscarPorId(id) {
    return await prisma.curso.findUnique({
      where: { id },
    });
  }

  async buscarPorNome(nome) {
    const alvo = nome.trim().toLowerCase();
    const cursos = await prisma.curso.findMany();
    return cursos.find((c) => c.nome.trim().toLowerCase() === alvo) ?? null;
  }

  async criar(dados) {
    return await prisma.curso.create({
      data: dados,
    });
  }

  async atualizar(id, dados) {
    const existente = await this.buscarPorId(id);
    if (!existente) {
      throw new Error("Curso não encontrado");
    }

    return await prisma.curso.update({
      where: { id },
      data: dados,
    });
  }
}
