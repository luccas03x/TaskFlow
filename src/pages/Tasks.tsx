import { Inbox } from "lucide-react";
import { TaskPage } from "./TaskPage";

function todas() {
  return true;
}

export function Tasks() {
  return (
    <TaskPage
      rotulo="Visão geral"
      titulo="Todas as tarefas"
      descricao="Todas as tarefas cadastradas, das pendentes às concluídas."
      filtrar={todas}
      mostrarIndicadores
      vazio={{
        icone: Inbox,
        titulo: "Nenhuma tarefa ainda",
        descricao: "Crie a sua primeira tarefa para começar a organizar o dia.",
      }}
    />
  );
}
