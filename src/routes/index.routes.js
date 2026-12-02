import { Router } from "express";
import { cursosRouter } from "./cursos.routes.js";
import { turmasRouter } from "./turmas.routes.js";

const router = Router();
router.use("/cursos", cursosRouter);
router.use("/turmas", turmasRouter);

export default router;
