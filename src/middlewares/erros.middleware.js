export const middlewareDeErros = (err, req, res, next) => {
  const status = err.statusCode || err.status || 500;
  const mensagem = status < 500 ? err.message : "Erro interno do servidor";

  if (status >= 500) {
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
