import { prisma } from "../config/database.js";

export class MatriculasRepositoryPrisma {
  async listarTodas() {
    return prisma.matricula.findMany({
      orderBy: { id: "asc" },
      include: { aluno: true, turma: { include: { curso: true } } },
    });
  }

  async buscarPorId(id) {
    return prisma.matricula.findUnique({
      where: { id },
      include: { aluno: true, turma: true },
    });
  }

  async buscarPorAlunoTurma(alunoId, turmaId) {
    return prisma.matricula.findUnique({
      where: { alunoId_turmaId: { alunoId, turmaId } },
    });
  }

  async contarAtivasNaTurma(turmaId) {
    return prisma.matricula.count({
      where: { turmaId, situacao: { not: "TRANCADO" } },
    });
  }

  async listarPorTurma(turmaId) {
    return prisma.matricula.findMany({
      where: { turmaId },
      orderBy: { id: "asc" },
      include: { aluno: true },
    });
  }

  async listarPorAluno(alunoId) {
    return prisma.matricula.findMany({
      where: { alunoId },
      orderBy: { id: "asc" },
      include: { turma: { include: { curso: true } } },
    });
  }

  async criar(dados) {
    return prisma.matricula.create({
      data: dados,
      include: { aluno: true, turma: true },
    });
  }

  async atualizar(id, dados) {
    return prisma.matricula.update({
      where: { id },
      data: dados,
      include: { aluno: true, turma: true },
    });
  }
}
