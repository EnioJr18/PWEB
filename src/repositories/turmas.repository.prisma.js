import { prisma } from "../config/database.js";

export class TurmasRepositoryPrisma {
  async listarTodos() {
    return prisma.turma.findMany({
      orderBy: { id: "asc" },
      include: { curso: true },
    });
  }
  async buscarPorCodigoSemestre(codigo, semestre) {
    return prisma.turma.findUnique({
      where: { codigo_semestre: { codigo, semestre } },
    });
  }
  async criar(dados) {
    return prisma.turma.create({ data: dados, include: { curso: true } });
  }
}
