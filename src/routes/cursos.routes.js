import { Router } from "express";
import { CursosService } from "../services/cursos.services.js";
import { CursosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { CursosController } from "../controllers/cursos.controller.js";
import { validarNovoCurso, validarAtualizacaoCurso } from "../middlewares/validacao.middleware.js";

const repository = new CursosRepositoryPrisma();
const service = new CursosService(repository);
const controller = new CursosController(service);
const router = Router();

router.get("/", (req, res, next) => controller.listarCursos(req, res, next));
router.get("/:id", (req, res, next) => controller.buscarCursoPorId(req, res, next));
router.post("/", validarNovoCurso, (req, res, next) => controller.criarCurso(req, res, next));
router.put("/:id", validarAtualizacaoCurso, (req, res, next) => controller.atualizarCurso(req, res, next));

export { router as cursosRouter };
