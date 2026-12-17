import { FolderOpen } from "lucide-react";
import { useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import type { Tarefa } from "../types/Tarefa";
import { mesmoProjeto } from "../utils/tarefas";
import { TaskPage } from "./TaskPage";

export function Project() {
  const { projeto = "" } = useParams();
  const filtrar = useCallback((tarefa: Tarefa) => mesmoProjeto(tarefa, projeto), [projeto]);
  const sugestao = useMemo(() => ({ projeto }), [projeto]);

  return (
    <TaskPage
      rotulo="Projeto"
      titulo={projeto}
      descricao="Todas as tarefas deste projeto."
      filtrar={filtrar}
      sugestao={sugestao}
      vazio={{
        icone: FolderOpen,
        titulo: "Projeto sem tarefas",
        descricao: "Não há tarefas com este projeto. Crie uma para ele aparecer no menu.",
      }}
    />
  );
}
