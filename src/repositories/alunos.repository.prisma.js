import { prisma } from "../config/database.js";

export class AlunosRepositoryPrisma {
  async listarTodos() {
    return prisma.aluno.findMany({ orderBy: { id: "asc" } });
  }

  async buscarPorId(id) {
    return prisma.aluno.findUnique({ where: { id } });
  }

  async buscarPorEmail(email) {
    return prisma.aluno.findUnique({ where: { email } });
  }

  async buscarPorMatricula(matricula) {
    return prisma.aluno.findUnique({ where: { matricula } });
  }

  async contarMatriculas(id) {
    return prisma.matricula.count({ where: { alunoId: id } });
  }

  async criar({ nome, email, matricula, dataNascimento }) {
    return prisma.aluno.create({
      data: { nome, email, matricula, dataNascimento: new Date(dataNascimento) },
    });
  }

  async atualizar(id, { nome, email, matricula, dataNascimento }) {
    return prisma.aluno.update({
      where: { id },
      data: { nome, email, matricula, dataNascimento: new Date(dataNascimento) },
    });
  }

  async remover(id) {
    await prisma.aluno.delete({ where: { id } });
    return true;
  }
}
