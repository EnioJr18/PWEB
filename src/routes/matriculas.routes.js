import { Router } from "express";
import { MatriculasRepositoryPrisma } from "../repositories/matriculas.repository.prisma.js";
import { AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { TurmasRepositoryPrisma } from "../repositories/turmas.repository.prisma.js";
import { MatriculasService } from "../services/matriculas.service.js";
import { MatriculasController } from "../controllers/matriculas.controller.js";
import {
  validarCriacaoMatricula,
  validarAtualizacaoMatricula,
} from "../middlewares/validacao.middleware.js";

const matriculasRepository = new MatriculasRepositoryPrisma();
const alunosRepository = new AlunosRepositoryPrisma();
const turmasRepository = new TurmasRepositoryPrisma();
const service = new MatriculasService(matriculasRepository, alunosRepository, turmasRepository);
const controller = new MatriculasController(service);
const router = Router();

router.post("/", validarCriacaoMatricula, (req, res, next) => controller.criar(req, res, next));
router.patch("/:id/nota", validarAtualizacaoMatricula, (req, res, next) => controller.lancarNota(req, res, next));

export { router as matriculasRouter };
