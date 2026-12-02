-- CreateTable
CREATE TABLE "turmas" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "codigo" TEXT NOT NULL,
    "semestre" TEXT NOT NULL,
    "vagas" INTEGER NOT NULL,
    "curso_id" INTEGER NOT NULL,
    CONSTRAINT "turmas_curso_id_fkey" FOREIGN KEY ("curso_id") REFERENCES "cursos" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "turmas_codigo_semestre_key" ON "turmas"("codigo", "semestre");
