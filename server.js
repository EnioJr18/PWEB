import express from "express";
import expressLayouts from "express-ejs-layouts";
import session from "express-session";
import flash from "connect-flash";
import methodOverride from "method-override";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

import apiRouter from "./src/routes/index.routes.js";
import webRouter from "./src/routes/web.routes.js";
import { middlewareDeErros } from "./src/middlewares/erros.middleware.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

app.set("view engine", "ejs");
app.set("views", join(__dirname, "src/views"));
app.use(expressLayouts);
app.set("layout", "layouts/base");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(join(__dirname, "src/public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "escola-de-cursos-dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", secure: false },
  }),
);
app.use(flash());
app.use((req, res, next) => {
  res.locals.flash = {
    sucesso: req.flash("sucesso"),
    erro: req.flash("erro"),
  };
  next();
});

app.use("/api", apiRouter);
app.use("/", webRouter);

app.use((req, res, next) => {
  const erro = new Error("Rota não encontrada");
  erro.statusCode = 404;
  next(erro);
});
app.use(middlewareDeErros);

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => {
  console.log(`Escola de Cursos em http://localhost:${PORT}`);
});
