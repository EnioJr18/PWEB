import { Router } from "express";
import { TurmasRepositoryPrisma } from "../repositories/turmas.repository.prisma.js";
import { CursosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { MatriculasRepositoryPrisma } from "../repositories/matriculas.repository.prisma.js";
import { TurmasService } from "../services/turmas.service.js";
import { TurmasController } from "../controllers/turmas.controller.js";
import { validarCriacaoTurma } from "../middlewares/validacao.middleware.js";

const turmasRepository = new TurmasRepositoryPrisma();
const cursosRepository = new CursosRepositoryPrisma();
const matriculasRepository = new MatriculasRepositoryPrisma();
const service = new TurmasService(turmasRepository, cursosRepository, matriculasRepository);
const controller = new TurmasController(service);
const router = Router();

router.get("/", controller.listar);
router.post("/", validarCriacaoTurma, controller.criar);
router.get("/:id/alunos", controller.listarAlunos);

export { router as turmasRouter };
