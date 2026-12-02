import { Router } from "express";

import { CursosService } from "../services/cursos.services.js";
import { CursosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { CursosController } from "../controllers/cursos.controller.js";
import {
  validarNovoCurso,
  validarAtualizacaoCurso,
} from "../middlewares/validacao.middleware.js";

const cursosRepository = new CursosRepositoryPrisma();
const cursosService = new CursosService(cursosRepository);
const cursosController = new CursosController(cursosService);

const router = Router();

router.get("/", (req, res) => cursosController.listarCursos(req, res));
router.get("/:id", (req, res) => cursosController.buscarCursoPorId(req, res));
router.post("/", validarNovoCurso, (req, res) =>
  cursosController.criarCurso(req, res),
);
router.put("/:id", validarAtualizacaoCurso, (req, res) =>
  cursosController.atualizarCurso(req, res),
);

export { router as cursosRouter };
