import { CalendarDays } from "lucide-react";
import type { Tarefa } from "../types/Tarefa";
import { ehFutura } from "../utils/datas";
import { TaskPage } from "./TaskPage";

function futura(tarefa: Tarefa) {
  return !tarefa.concluida && ehFutura(tarefa.data);
}

export function Upcoming() {
  return (
    <TaskPage
      rotulo="Planejamento"
      titulo="Próximas"
      descricao="Tarefas previstas para os próximos dias."
      filtrar={futura}
      vazio={{
        icone: CalendarDays,
        titulo: "Nada planejado",
        descricao: "Nenhuma tarefa com prazo a partir de amanhã.",
      }}
    />
  );
}
