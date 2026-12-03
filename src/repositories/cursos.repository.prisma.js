import { prisma } from "../config/database.js";

export class CursosRepositoryPrisma {
  async listarTodos() {
    return prisma.curso.findMany({ orderBy: { id: "asc" } });
  }

  async listarComTurmas() {
    return prisma.curso.findMany({
      orderBy: { id: "asc" },
      include: { turmas: { orderBy: { id: "asc" } } },
    });
  }

  async buscarPorId(id) {
    return prisma.curso.findUnique({ where: { id } });
  }

  async buscarPorNome(nome) {
    const alvo = nome.trim().toLowerCase();
    const cursos = await prisma.curso.findMany();
    return cursos.find((curso) => curso.nome.trim().toLowerCase() === alvo) ?? null;
  }

  async contarTurmas(id) {
    return prisma.turma.count({ where: { cursoId: id } });
  }

  async criar(dados) {
    return prisma.curso.create({ data: dados });
  }

  async atualizar(id, dados) {
    return prisma.curso.update({ where: { id }, data: dados });
  }

  async remover(id) {
    await prisma.curso.delete({ where: { id } });
    return true;
  }
}
