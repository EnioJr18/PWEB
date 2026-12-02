export function validarNovoCurso(req, res, next) {
  const novoCurso = req.body;
  const { nome, cargaHoraria, nivel, preco, ativo } = novoCurso;
  const erros = [];

  if (
    typeof nome !== "string" ||
    nome.trim().length < 3 ||
    nome.trim().length > 80
  ) {
    erros.push("O nome do curso deve ser uma string entre 3 e 80 caracteres.");
  }
  if (
    typeof cargaHoraria !== "number" ||
    cargaHoraria < 20 ||
    cargaHoraria > 400
  ) {
    erros.push("A carga horária deve ser um número positivo entre 20 e 400.");
  }
  if (!["BASICO", "INTERMEDIARIO", "AVANCADO"].includes(nivel)) {
    erros.push(
      "O nível do curso deve ser 'BASICO', 'INTERMEDIARIO' ou 'AVANCADO'.",
    );
  }
  if (!Number.isInteger(preco) || preco <= 0) {
    erros.push("O preço do curso deve ser um número inteiro e positivo.");
  }
  if (typeof ativo !== "boolean") {
    erros.push("O campo 'ativo' deve ser um valor booleano.");
  }

  if (erros.length > 0) {
    return res.status(400).json({ errors: erros });
  }

  next();
}

export function validarAtualizacaoCurso(req, res, next) {
  const cursoAtualizado = req.body;
  const { nome, cargaHoraria, nivel, preco, ativo } = cursoAtualizado;
  const erros = [];

  if (
    typeof nome !== "string" ||
    nome.trim().length < 3 ||
    nome.trim().length > 80
  ) {
    erros.push("O nome do curso deve ser uma string entre 3 e 80 caracteres.");
  }
  if (
    typeof cargaHoraria !== "number" ||
    cargaHoraria < 20 ||
    cargaHoraria > 400
  ) {
    erros.push("A carga horária deve ser um número positivo entre 20 e 400.");
  }
  if (!["BASICO", "INTERMEDIARIO", "AVANCADO"].includes(nivel)) {
    erros.push(
      "O nível do curso deve ser 'BASICO', 'INTERMEDIARIO' ou 'AVANCADO'.",
    );
  }
  if (!Number.isInteger(preco) || preco <= 0) {
    erros.push("O preço do curso deve ser um número inteiro e positivo.");
  }
  if (typeof ativo !== "boolean") {
    erros.push("O campo 'ativo' deve ser um valor booleano.");
  }

  if (erros.length > 0) {
    return res.status(400).json({ errors: erros });
  }

  next();
}

const CODIGO = /^[A-Z]{2,4}-\d{3}$/;
const SEMESTRE = /^\d{4}\.[12]$/;
export function validarCriacaoTurma(req, res, next) {
  const { codigo, semestre, vagas, cursoId } = req.body;
  const erros = [];
  if (typeof codigo !== "string" || !CODIGO.test(codigo))
    erros.push("codigo deve seguir o formato AA-000(ex.: POO - 101)");
  if (typeof semestre !== "string" || !SEMESTRE.test(semestre))
    erros.push("semestre deve seguir o formato AAAA.N(ex.: 2026.1)");
  if (!Number.isInteger(vagas) || vagas < 1 || vagas > 60)
    erros.push("vagas deve ser um inteiro entre 1 e 60");
  if (!Number.isInteger(cursoId) || cursoId < 1)
    erros.push("cursoId deve ser um inteiro válido");
  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}
