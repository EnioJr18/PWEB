const NIVEIS = ["BASICO", "INTERMEDIARIO", "AVANCADO"];
const SITUACOES = ["CURSANDO", "APROVADO", "REPROVADO", "TRANCADO"];
const CODIGO = /^[A-Z]{2,4}-\d{3}$/;
const SEMESTRE = /^\d{4}\.[12]$/;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function validarNovoCurso(req, res, next) {
  const { nome, cargaHoraria, nivel, preco, ativo } = req.body;
  const erros = [];

  if (typeof nome !== "string" || nome.trim().length < 3 || nome.trim().length > 80) {
    erros.push("O nome do curso deve ter entre 3 e 80 caracteres.");
  }
  if (!Number.isInteger(cargaHoraria) || cargaHoraria < 20 || cargaHoraria > 400) {
    erros.push("A carga horária deve ser um inteiro entre 20 e 400.");
  }
  if (!NIVEIS.includes(nivel)) {
    erros.push("O nível deve ser BASICO, INTERMEDIARIO ou AVANCADO.");
  }
  if (typeof preco !== "number" || !Number.isFinite(preco) || preco < 0) {
    erros.push("O preço deve ser um número válido e não negativo.");
  }
  if (typeof ativo !== "boolean") {
    erros.push("O campo ativo deve ser booleano.");
  }
  if (ativo === true && preco === 0) {
    erros.push("Curso ativo não pode ter preço zero.");
  }

  if (erros.length) return res.status(400).json({ erros });
  next();
}

export function validarAtualizacaoCurso(req, res, next) {
  return validarNovoCurso(req, res, next);
}

export function validarCriacaoTurma(req, res, next) {
  const { codigo, semestre, vagas, cursoId } = req.body;
  const erros = [];

  if (typeof codigo !== "string" || !CODIGO.test(codigo)) {
    erros.push("codigo deve seguir o formato AA-000 (ex.: POO-101).");
  }
  if (typeof semestre !== "string" || !SEMESTRE.test(semestre)) {
    erros.push("semestre deve seguir o formato AAAA.N (ex.: 2026.2).");
  }
  if (!Number.isInteger(vagas) || vagas < 1 || vagas > 60) {
    erros.push("vagas deve ser um inteiro entre 1 e 60.");
  }
  if (!Number.isInteger(cursoId) || cursoId < 1) {
    erros.push("cursoId deve ser um inteiro válido.");
  }

  if (erros.length) return res.status(400).json({ erros });
  next();
}

export function validarCriacaoAluno(req, res, next) {
  const { nome, email, matricula, dataNascimento } = req.body;
  const erros = [];

  if (typeof nome !== "string" || nome.trim().length < 3 || nome.trim().length > 80) {
    erros.push("nome deve ser texto de 3 a 80 caracteres.");
  }
  if (typeof email !== "string" || !EMAIL.test(email)) {
    erros.push("email deve ter um formato válido.");
  }
  if (typeof matricula !== "string" || !/^\d{10}$/.test(matricula)) {
    erros.push("matricula deve ter 10 dígitos.");
  }

  const nascimento = new Date(dataNascimento);
  if (typeof dataNascimento !== "string" || Number.isNaN(nascimento.getTime())) {
    erros.push("dataNascimento deve ser uma data válida (AAAA-MM-DD).");
  } else {
    const idade = Math.floor((Date.now() - nascimento.getTime()) / (365.25 * 24 * 3600 * 1000));
    if (idade < 15) erros.push("aluno deve ter ao menos 15 anos.");
  }

  if (erros.length) return res.status(400).json({ erros });
  next();
}

export function validarCriacaoMatricula(req, res, next) {
  const { alunoId, turmaId, nota } = req.body;
  const erros = [];

  if (!Number.isInteger(alunoId) || alunoId < 1) {
    erros.push("alunoId deve ser um inteiro válido.");
  }
  if (!Number.isInteger(turmaId) || turmaId < 1) {
    erros.push("turmaId deve ser um inteiro válido.");
  }
  if (nota !== undefined && (typeof nota !== "number" || nota < 0 || nota > 10)) {
    erros.push("nota, se enviada, deve ser um número entre 0 e 10.");
  }

  if (erros.length) return res.status(400).json({ erros });
  next();
}

export function validarAtualizacaoMatricula(req, res, next) {
  const { nota, situacao } = req.body;
  const erros = [];

  if (nota === undefined && situacao === undefined) {
    erros.push("Informe nota e/ou situacao para atualizar.");
  }
  if (nota !== undefined && (typeof nota !== "number" || nota < 0 || nota > 10)) {
    erros.push("nota deve ser um número entre 0 e 10.");
  }
  if (situacao !== undefined && !SITUACOES.includes(situacao)) {
    erros.push("situacao deve ser CURSANDO, APROVADO, REPROVADO ou TRANCADO.");
  }

  if (erros.length) return res.status(400).json({ erros });
  next();
}
