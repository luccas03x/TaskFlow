import type { Tarefa } from "../../types/Tarefa";
import { TaskCard } from "../TaskCard/TaskCard";
import "./TaskList.css";

type TaskListProps = {
  tarefas: Tarefa[];
  aoAlternarConclusao: (id: string) => void;
  aoEditar: (tarefa: Tarefa) => void;
  aoExcluir: (tarefa: Tarefa) => void;
};

export function TaskList({
  tarefas,
  aoAlternarConclusao,
  aoEditar,
  aoExcluir,
}: Readonly<TaskListProps>) {
  return (
    <div className="task-list">
      {tarefas.map((tarefa, indice) => (
        <TaskCard
          key={tarefa._id ?? `sem-id-${indice}`}
          tarefa={tarefa}
          aoAlternarConclusao={aoAlternarConclusao}
          aoEditar={aoEditar}
          aoExcluir={aoExcluir}
        />
      ))}
    </div>
  );
}
