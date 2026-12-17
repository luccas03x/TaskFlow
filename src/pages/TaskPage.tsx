import { CircleAlert, Plus, SearchX } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";
import type { LayoutContext } from "../components/Layout/Layout";
import { TaskIndicators } from "../components/TaskIndicators/TaskIndicators";
import { TaskList } from "../components/TaskList/TaskList";
import { useTarefas } from "../contexts/tarefasContexto";
import type { NovaTarefa, Tarefa } from "../types/Tarefa";
import { filtrarPorBusca, ordenarTarefas } from "../utils/tarefas";
import "./TaskPage.css";

type TaskPageProps = {
  rotulo: string;
  titulo: string;
  descricao: string;
  filtrar: (tarefa: Tarefa) => boolean;
  /** Valores já preenchidos ao criar uma tarefa por esta página. */
  sugestao?: Partial<NovaTarefa>;
  mostrarIndicadores?: boolean;
  vazio: { icone: LucideIcon; titulo: string; descricao: string };
};

/**
 * Estrutura comum das páginas: cabeçalho, busca, carregamento,
 * erro, estado vazio e lista. Cada página só diz qual filtro usar.
 */
export function TaskPage({
  rotulo,
  titulo,
  descricao,
  filtrar,
  sugestao,
  mostrarIndicadores = false,
  vazio,
}: Readonly<TaskPageProps>) {
  const { busca, abrirNovaTarefa, abrirEdicao, pedirExclusao, abrirConfiguracoes } =
    useOutletContext<LayoutContext>();
  const { tarefas, carregando, erro, recarregar, configuracao, alternarConclusao } =
    useTarefas();

  const tarefasDaPagina = useMemo(
    () => ordenarTarefas(filtrarPorBusca(tarefas.filter(filtrar), busca)),
    [tarefas, filtrar, busca],
  );

  function renderizarConteudo() {
    if (carregando) {
      return (
        <div className="task-page__carregando" aria-busy="true" aria-label="Carregando tarefas">
          {[1, 2, 3].map((item) => (
            <span key={item} />
          ))}
        </div>
      );
    }

    if (erro) {
      return (
        <div className="task-page__erro" role="alert">
          <CircleAlert size={20} />
          <p>{erro}</p>
          <div>
            <button className="botao botao--secundario" type="button" onClick={recarregar}>
              Tentar de novo
            </button>
            {configuracao.modo === "api" && (
              <button className="botao botao--primario" type="button" onClick={abrirConfiguracoes}>
                Configurações
              </button>
            )}
          </div>
        </div>
      );
    }

    if (tarefasDaPagina.length === 0) {
      return busca.trim() ? (
        <EmptyState
          icone={SearchX}
          titulo="Nenhuma tarefa encontrada"
          descricao={`Nada nesta página combina com "${busca.trim()}". Tente outra palavra.`}
        />
      ) : (
        <EmptyState
          icone={vazio.icone}
          titulo={vazio.titulo}
          descricao={vazio.descricao}
          acao={
            <button className="botao botao--primario" type="button" onClick={() => abrirNovaTarefa(sugestao)}>
              <Plus size={17} />
              Nova tarefa
            </button>
          }
        />
      );
    }

    return (
      <TaskList
        tarefas={tarefasDaPagina}
        aoAlternarConclusao={alternarConclusao}
        aoEditar={abrirEdicao}
        aoExcluir={pedirExclusao}
      />
    );
  }

  return (
    <section className="task-page">
      <div className="task-page__heading">
        <div>
          <p className="page-eyebrow">{rotulo}</p>
          <h1>{titulo}</h1>
          <p>
            {busca.trim() && !carregando && !erro
              ? `${tarefasDaPagina.length} ${tarefasDaPagina.length === 1 ? "resultado" : "resultados"} para "${busca.trim()}"`
              : descricao}
          </p>
        </div>
        <button className="botao botao--primario" type="button" onClick={() => abrirNovaTarefa(sugestao)}>
          <Plus size={17} />
          Nova tarefa
        </button>
      </div>

      {mostrarIndicadores && !carregando && !erro && <TaskIndicators tarefas={tarefas} />}

      {renderizarConteudo()}
    </section>
  );
}
