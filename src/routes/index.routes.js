import { Router } from "express";
import { cursosRouter } from "./cursos.routes.js";
import { turmasRouter } from "./turmas.routes.js";
import { alunosRouter } from "./alunos.routes.js";
import { matriculasRouter } from "./matriculas.routes.js";

const router = Router();
router.use("/cursos", cursosRouter);
router.use("/turmas", turmasRouter);
router.use("/alunos", alunosRouter);
router.use("/matriculas", matriculasRouter);

export default router;
