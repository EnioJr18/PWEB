import { AppError } from "../utils/AppError.js";

export const middlewareDeErros = (err, req, res, next) => {
  const status = err instanceof AppError ? err.statusCode : 500;
  const mensagem = err instanceof AppError ? err.message : "Erro interno do servidor";

  if (!(err instanceof AppError)) {
    console.error(err);
  }

  if (req.originalUrl.startsWith("/api")) {
    return res.status(status).json({ erro: mensagem });
  }

  return res.status(status).render("erros/erro", {
    status,
    mensagem,
  });
};
