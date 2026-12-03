import { Router } from "express";
import { AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { MatriculasRepositoryPrisma } from "../repositories/matriculas.repository.prisma.js";
import { AlunosService } from "../services/alunos.service.js";
import { AlunosController } from "../controllers/alunos.controller.js";
import { validarCriacaoAluno } from "../middlewares/validacao.middleware.js";

const alunosRepository = new AlunosRepositoryPrisma();
const matriculasRepository = new MatriculasRepositoryPrisma();
const service = new AlunosService(alunosRepository, matriculasRepository);
const controller = new AlunosController(service);
const router = Router();

router.get("/", (req, res, next) => controller.listar(req, res, next));
router.post("/", validarCriacaoAluno, (req, res, next) => controller.criar(req, res, next));
router.get("/:id/turmas", (req, res, next) => controller.listarTurmas(req, res, next));
router.get("/:id", (req, res, next) => controller.buscarPorId(req, res, next));

export { router as alunosRouter };
