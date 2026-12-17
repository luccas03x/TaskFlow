import { CircleCheckBig } from "lucide-react";
import type { Tarefa } from "../types/Tarefa";
import { TaskPage } from "./TaskPage";

function concluida(tarefa: Tarefa) {
  return tarefa.concluida;
}

export function Completed() {
  return (
    <TaskPage
      rotulo="Histórico"
      titulo="Concluídas"
      descricao="Tarefas que já foram finalizadas. Clique no círculo para reabrir."
      filtrar={concluida}
      vazio={{
        icone: CircleCheckBig,
        titulo: "Nenhuma tarefa concluída",
        descricao: "As tarefas que você marcar como feitas aparecem aqui.",
      }}
    />
  );
}
