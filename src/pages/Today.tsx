import { Sun } from "lucide-react";
import type { Tarefa } from "../types/Tarefa";
import { ehAtrasada, ehHoje } from "../utils/datas";
import { TaskPage } from "./TaskPage";

// As atrasadas aparecem junto com as de hoje, para não ficarem esquecidas
function paraHoje(tarefa: Tarefa) {
  return !tarefa.concluida && (ehHoje(tarefa.data) || ehAtrasada(tarefa.data));
}

export function Today() {
  return (
    <TaskPage
      rotulo="Foco do dia"
      titulo="Hoje"
      descricao="O que vence hoje e o que ficou atrasado."
      filtrar={paraHoje}
      mostrarIndicadores
      vazio={{
        icone: Sun,
        titulo: "Nada para hoje",
        descricao: "Você não tem tarefas para hoje nem atrasadas. Aproveite ou adiante algo das próximas.",
      }}
    />
  );
}
