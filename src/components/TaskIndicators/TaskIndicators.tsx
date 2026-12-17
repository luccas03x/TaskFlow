import { AlarmClock, CalendarDays, CircleCheckBig, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Tarefa } from "../../types/Tarefa";
import { dataLocalISO, ehAtrasada, ehFutura, ehHoje } from "../../utils/datas";
import "./TaskIndicators.css";

type IndicatorCardProps = {
  icone: LucideIcon;
  rotulo: string;
  valor: number;
  cor: "primaria" | "perigo" | "info" | "sucesso";
};

function IndicatorCard({ icone: Icone, rotulo, valor, cor }: Readonly<IndicatorCardProps>) {
  return (
    <div className={`indicator-card indicator-card--${cor}`}>
      <span className="indicator-card__icone">
        <Icone size={19} />
      </span>
      <div>
        <strong>{valor}</strong>
        <span>{rotulo}</span>
      </div>
    </div>
  );
}

export function TaskIndicators({ tarefas }: Readonly<{ tarefas: Tarefa[] }>) {
  const hoje = dataLocalISO();
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida);
  const concluidas = tarefas.length - pendentes.length;
  const progresso = tarefas.length ? Math.round((concluidas / tarefas.length) * 100) : 0;

  return (
    <section className="task-indicators" aria-label="Resumo das tarefas">
      <div className="task-indicators__cards">
        <IndicatorCard
          icone={Sun}
          rotulo="Para hoje"
          valor={pendentes.filter((tarefa) => ehHoje(tarefa.data, hoje)).length}
          cor="primaria"
        />
        <IndicatorCard
          icone={AlarmClock}
          rotulo="Atrasadas"
          valor={pendentes.filter((tarefa) => ehAtrasada(tarefa.data, hoje)).length}
          cor="perigo"
        />
        <IndicatorCard
          icone={CalendarDays}
          rotulo="Próximas"
          valor={pendentes.filter((tarefa) => ehFutura(tarefa.data, hoje)).length}
          cor="info"
        />
        <IndicatorCard icone={CircleCheckBig} rotulo="Concluídas" valor={concluidas} cor="sucesso" />
      </div>
      <div className="task-indicators__progresso">
        <div className="task-indicators__barra" role="progressbar" aria-valuenow={progresso} aria-valuemin={0} aria-valuemax={100} aria-label="Tarefas concluídas">
          <span style={{ width: `${progresso}%` }} />
        </div>
        <span>
          {concluidas} de {tarefas.length} concluídas · {progresso}%
        </span>
      </div>
    </section>
  );
}
