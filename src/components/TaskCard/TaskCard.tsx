import { CalendarDays, Circle, CircleCheckBig, Flag, Folder, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ROTULOS_PRIORIDADE } from "../../types/Tarefa";
import type { Tarefa } from "../../types/Tarefa";
import { ehAtrasada, ehHoje, formatarPrazo } from "../../utils/datas";
import "./TaskCard.css";

type TaskCardProps = {
  tarefa: Tarefa;
  aoAlternarConclusao: (id: string) => void;
  aoEditar: (tarefa: Tarefa) => void;
  aoExcluir: (tarefa: Tarefa) => void;
};

export function TaskCard({
  tarefa,
  aoAlternarConclusao,
  aoEditar,
  aoExcluir,
}: Readonly<TaskCardProps>) {
  const atrasada = !tarefa.concluida && ehAtrasada(tarefa.data);
  const paraHoje = !tarefa.concluida && ehHoje(tarefa.data);
  const prioridade = tarefa.prioridade in ROTULOS_PRIORIDADE ? tarefa.prioridade : "medium";

  let classePrazo = "task-card__prazo";
  if (atrasada) classePrazo += " task-card__prazo--atrasada";
  if (paraHoje) classePrazo += " task-card__prazo--hoje";

  return (
    <article className={tarefa.concluida ? "task-card task-card--completed" : "task-card"}>
      <button
        className="task-card__check"
        type="button"
        aria-label={tarefa.concluida ? `Reabrir "${tarefa.titulo}"` : `Concluir "${tarefa.titulo}"`}
        aria-pressed={tarefa.concluida}
        onClick={() => tarefa._id && aoAlternarConclusao(tarefa._id)}
      >
        {tarefa.concluida ? <CircleCheckBig size={22} /> : <Circle size={22} />}
      </button>
      <div className="task-card__content">
        <div className="task-card__header">
          <h3>{tarefa.titulo}</h3>
          <div className="task-card__actions">
            <button
              className="task-card__editar"
              type="button"
              aria-label={`Editar "${tarefa.titulo}"`}
              title="Editar"
              onClick={() => aoEditar(tarefa)}
            >
              <Pencil size={17} />
            </button>
            <button
              className="task-card__excluir"
              type="button"
              aria-label={`Excluir "${tarefa.titulo}"`}
              title="Excluir"
              onClick={() => aoExcluir(tarefa)}
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>
        {tarefa.descricao && <p>{tarefa.descricao}</p>}
        <div className="task-card__meta">
          <span className={classePrazo}>
            <CalendarDays size={15} />
            {atrasada ? `Atrasada · ${formatarPrazo(tarefa.data)}` : formatarPrazo(tarefa.data)}
          </span>
          {tarefa.projeto && (
            <Link
              className="task-card__projeto"
              to={`/projetos/${encodeURIComponent(tarefa.projeto)}`}
            >
              <Folder size={14} />
              {tarefa.projeto}
            </Link>
          )}
          <span className={`task-card__prioridade task-card__prioridade--${prioridade}`}>
            <Flag size={13} />
            {ROTULOS_PRIORIDADE[prioridade]}
          </span>
        </div>
      </div>
    </article>
  );
}
