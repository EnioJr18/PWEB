import { Router } from "express";
import { CursosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { TurmasRepositoryPrisma } from "../repositories/turmas.repository.prisma.js";
import { MatriculasRepositoryPrisma } from "../repositories/matriculas.repository.prisma.js";
import { CursosService } from "../services/cursos.services.js";
import { AlunosService } from "../services/alunos.service.js";
import { TurmasService } from "../services/turmas.service.js";
import { MatriculasService } from "../services/matriculas.service.js";
const cursosRepo = new CursosRepositoryPrisma();
const alunosRepo = new AlunosRepositoryPrisma();
const turmasRepo = new TurmasRepositoryPrisma();
const matriculasRepo = new MatriculasRepositoryPrisma();

const cursosService = new CursosService(cursosRepo);
const alunosService = new AlunosService(alunosRepo, matriculasRepo);
const turmasService = new TurmasService(turmasRepo, cursosRepo, matriculasRepo);
const matriculasService = new MatriculasService(matriculasRepo, alunosRepo, turmasRepo);

const router = Router();
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const CODIGO = /^[A-Z]{2,4}-\d{3}$/;
const SEMESTRE = /^\d{4}\.[12]$/;

function normalizarCurso(body) {
  return {
    nome: String(body.nome ?? "").trim(),
    cargaHoraria: Number(body.cargaHoraria),
    nivel: body.nivel,
    preco: Number(body.preco),
    ativo: body.ativo === "true",
  };
}

function validarCurso(dados) {
  if (
    dados.nome.length < 3 || dados.nome.length > 80 ||
    !Number.isInteger(dados.cargaHoraria) || dados.cargaHoraria < 20 || dados.cargaHoraria > 400 ||
    !["BASICO", "INTERMEDIARIO", "AVANCADO"].includes(dados.nivel) ||
    !Number.isFinite(dados.preco) || dados.preco < 0
  ) throw Object.assign(new Error("Preencha os campos do curso corretamente"), { statusCode: 400 });
}

function normalizarAluno(body) {
  return {
    nome: String(body.nome ?? "").trim(),
    email: String(body.email ?? "").trim(),
    matricula: String(body.matricula ?? "").trim(),
    dataNascimento: String(body.dataNascimento ?? ""),
  };
}

function validarAluno(dados) {
  if (dados.nome.length < 3 || dados.nome.length > 80) {
    throw Object.assign(new Error("nome deve ter de 3 a 80 caracteres"), { statusCode: 400 });
  }
  if (!EMAIL.test(dados.email)) throw Object.assign(new Error("Informe um e-mail válido"), { statusCode: 400 });
  if (!/^\d{10}$/.test(dados.matricula)) throw Object.assign(new Error("matrícula deve ter 10 dígitos"), { statusCode: 400 });
  const nascimento = new Date(dados.dataNascimento);
  if (!dados.dataNascimento || Number.isNaN(nascimento.getTime())) {
    throw Object.assign(new Error("Informe uma data de nascimento válida"), { statusCode: 400 });
  }
  const idade = Math.floor((Date.now() - nascimento.getTime()) / (365.25 * 24 * 3600 * 1000));
  if (idade < 15) throw Object.assign(new Error("Aluno deve ter ao menos 15 anos"), { statusCode: 400 });
}

function normalizarTurma(body) {
  return {
    codigo: String(body.codigo ?? "").trim(),
    semestre: String(body.semestre ?? "").trim(),
    vagas: Number(body.vagas),
    cursoId: Number(body.cursoId),
  };
}

function validarTurma(dados) {
  if (!CODIGO.test(dados.codigo)) throw Object.assign(new Error("Código deve seguir o formato AA-000 (ex.: POO-101)"), { statusCode: 400 });
  if (!SEMESTRE.test(dados.semestre)) throw Object.assign(new Error("Semestre deve seguir o formato AAAA.N (ex.: 2026.2)"), { statusCode: 400 });
  if (!Number.isInteger(dados.vagas) || dados.vagas < 1 || dados.vagas > 60) {
    throw Object.assign(new Error("Vagas deve ser um inteiro entre 1 e 60"), { statusCode: 400 });
  }
  if (!Number.isInteger(dados.cursoId) || dados.cursoId < 1) throw Object.assign(new Error("Selecione um curso válido"), { statusCode: 400 });
}

function dataParaInput(data) {
  return new Date(data).toISOString().slice(0, 10);
}

function flashErro(res, view, dados, error, extras = {}) {
  return res.status(error.statusCode).render(view, {
    dados,
    ...extras,
    flash: { sucesso: [], erro: [error.message] },
  });
}

// Página inicial: cursos e turmas (relacionamento 1-N).
router.get("/", async (req, res, next) => {
  try {
    res.render("cursos/index", { cursos: await cursosService.listarComTurmas() });
  } catch (error) { next(error); }
});

// CRUD de Curso pela interface.
router.get("/cursos/novo", (req, res) => res.render("cursos/form", { dados: {} }));

router.post("/cursos", async (req, res, next) => {
  const dados = normalizarCurso(req.body);
  try {
    validarCurso(dados);
    await cursosService.criar(dados);
    req.flash("sucesso", "Curso criado com sucesso");
    res.redirect("/");
  } catch (error) {
    if (error.statusCode) return flashErro(res, "cursos/form", dados, error);
    next(error);
  }
});

router.get("/cursos/:id/editar", async (req, res, next) => {
  try {
    const dados = await cursosService.buscarPorId(Number(req.params.id));
    res.render("cursos/editar", { dados });
  } catch (error) { next(error); }
});

router.put("/cursos/:id", async (req, res, next) => {
  const dados = normalizarCurso(req.body);
  const id = Number(req.params.id);
  try {
    validarCurso(dados);
    await cursosService.atualizar(id, dados);
    req.flash("sucesso", "Curso atualizado");
    res.redirect("/");
  } catch (error) {
    if (error.statusCode) return flashErro(res, "cursos/editar", { id, ...dados }, error);
    next(error);
  }
});

router.delete("/cursos/:id", async (req, res, next) => {
  try {
    await cursosService.remover(Number(req.params.id));
    req.flash("sucesso", "Curso excluído");
    res.redirect("/");
  } catch (error) {
    if (error.statusCode) { req.flash("erro", error.message); return res.redirect("/"); }
    next(error);
  }
});

// CRUD de Aluno (desafio opcional do roteiro).
router.get("/alunos", async (req, res, next) => {
  try { res.render("alunos/index", { alunos: await alunosService.listarTodos() }); }
  catch (error) { next(error); }
});

router.get("/alunos/novo", (req, res) => res.render("alunos/form", { dados: {} }));

router.post("/alunos", async (req, res, next) => {
  const dados = normalizarAluno(req.body);
  try {
    validarAluno(dados);
    await alunosService.criar(dados);
    req.flash("sucesso", "Aluno cadastrado com sucesso");
    res.redirect("/alunos");
  } catch (error) {
    if (error.statusCode) return flashErro(res, "alunos/form", dados, error);
    next(error);
  }
});

router.get("/alunos/:id/editar", async (req, res, next) => {
  try {
    const aluno = await alunosService.buscarPorId(Number(req.params.id));
    const dados = { ...aluno, dataNascimento: dataParaInput(aluno.dataNascimento) };
    res.render("alunos/editar", { dados });
  } catch (error) { next(error); }
});

router.put("/alunos/:id", async (req, res, next) => {
  const dados = normalizarAluno(req.body);
  const id = Number(req.params.id);
  try {
    validarAluno(dados);
    await alunosService.atualizar(id, dados);
    req.flash("sucesso", "Aluno atualizado");
    res.redirect("/alunos");
  } catch (error) {
    if (error.statusCode) return flashErro(res, "alunos/editar", { id, ...dados }, error);
    next(error);
  }
});

router.delete("/alunos/:id", async (req, res, next) => {
  try {
    await alunosService.remover(Number(req.params.id));
    req.flash("sucesso", "Aluno excluído");
    res.redirect("/alunos");
  } catch (error) {
    if (error.statusCode) { req.flash("erro", error.message); return res.redirect("/alunos"); }
    next(error);
  }
});

// CRUD de Turma (desafio opcional do roteiro).
router.get("/turmas", async (req, res, next) => {
  try { res.render("turmas/index", { turmas: await turmasService.listarTodos() }); }
  catch (error) { next(error); }
});

router.get("/turmas/nova", async (req, res, next) => {
  try { res.render("turmas/form", { dados: {}, cursos: await cursosService.listarTodos() }); }
  catch (error) { next(error); }
});

router.post("/turmas", async (req, res, next) => {
  const dados = normalizarTurma(req.body);
  try {
    validarTurma(dados);
    await turmasService.criar(dados);
    req.flash("sucesso", "Turma cadastrada com sucesso");
    res.redirect("/turmas");
  } catch (error) {
    if (error.statusCode) {
      return flashErro(res, "turmas/form", dados, error, { cursos: await cursosService.listarTodos() });
    }
    next(error);
  }
});

router.get("/turmas/:id/editar", async (req, res, next) => {
  try {
    const dados = await turmasService.buscarPorId(Number(req.params.id));
    res.render("turmas/editar", { dados, cursos: await cursosService.listarTodos() });
  } catch (error) { next(error); }
});

router.put("/turmas/:id", async (req, res, next) => {
  const dados = normalizarTurma(req.body);
  const id = Number(req.params.id);
  try {
    validarTurma(dados);
    await turmasService.atualizar(id, dados);
    req.flash("sucesso", "Turma atualizada");
    res.redirect("/turmas");
  } catch (error) {
    if (error.statusCode) {
      return flashErro(res, "turmas/editar", { id, ...dados }, error, { cursos: await cursosService.listarTodos() });
    }
    next(error);
  }
});

router.delete("/turmas/:id", async (req, res, next) => {
  try {
    await turmasService.remover(Number(req.params.id));
    req.flash("sucesso", "Turma excluída");
    res.redirect("/turmas");
  } catch (error) {
    if (error.statusCode) { req.flash("erro", error.message); return res.redirect("/turmas"); }
    next(error);
  }
});

router.get("/matriculas", async (req, res, next) => {
  try { res.render("matriculas/index", { matriculas: await matriculasService.listarTodas() }); }
  catch (error) { next(error); }
});

router.get("/matriculas/nova", async (req, res, next) => {
  try {
    res.render("matriculas/form", {
      alunos: await alunosService.listarTodos(),
      turmas: await turmasService.listarTodos(),
      dados: {},
    });
  } catch (error) { next(error); }
});

router.post("/matriculas", async (req, res, next) => {
  const dados = { alunoId: Number(req.body.alunoId), turmaId: Number(req.body.turmaId) };
  try {
    if (!Number.isInteger(dados.alunoId) || dados.alunoId < 1 || !Number.isInteger(dados.turmaId) || dados.turmaId < 1) {
      throw Object.assign(new Error("Selecione um aluno e uma turma válidos"), { statusCode: 400 });
    }
    await matriculasService.criar(dados);
    req.flash("sucesso", "Matrícula realizada!");
    res.redirect("/matriculas");
  } catch (error) {
    if (error.statusCode) {
      return flashErro(res, "matriculas/form", dados, error, {
        alunos: await alunosService.listarTodos(),
        turmas: await turmasService.listarTodos(),
      });
    }
    next(error);
  }
});

router.patch("/matriculas/:id/nota", async (req, res, next) => {
  const dados = {
    nota: req.body.nota === "" || req.body.nota === undefined ? undefined : Number(req.body.nota),
    situacao: req.body.situacao,
  };
  try {
    if (dados.nota !== undefined && (!Number.isFinite(dados.nota) || dados.nota < 0 || dados.nota > 10)) {
      throw Object.assign(new Error("A nota deve ser um número entre 0 e 10"), { statusCode: 400 });
    }
    await matriculasService.lancarNota(Number(req.params.id), dados);
    req.flash("sucesso", "Matrícula atualizada");
    res.redirect("/matriculas");
  } catch (error) {
    if (error.statusCode) { req.flash("erro", error.message); return res.redirect("/matriculas"); }
    next(error);
  }
});

export default router;
