import { prisma } from "../config/database.js";

export class TurmasRepositoryPrisma {
  async listarTodos() {
    return prisma.turma.findMany({
      orderBy: { id: "asc" },
      include: { curso: true },
    });
  }

  async buscarPorId(id) {
    return prisma.turma.findUnique({
      where: { id },
      include: { curso: true },
    });
  }

  async buscarPorCodigoSemestre(codigo, semestre) {
    return prisma.turma.findUnique({
      where: { codigo_semestre: { codigo, semestre } },
    });
  }

  async contarMatriculas(id) {
    return prisma.matricula.count({ where: { turmaId: id } });
  }

  async criar(dados) {
    return prisma.turma.create({ data: dados, include: { curso: true } });
  }

  async atualizar(id, dados) {
    return prisma.turma.update({
      where: { id },
      data: dados,
      include: { curso: true },
    });
  }

  async remover(id) {
    await prisma.turma.delete({ where: { id } });
    return true;
  }
}
