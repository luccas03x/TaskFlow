import { useCallback, useMemo, useState } from "react";
import { Outlet } from "react-router-dom";
import { useTarefas } from "../../contexts/tarefasContexto";
import type { NovaTarefa, Tarefa } from "../../types/Tarefa";
import { dataLocalISO, ehAtrasada, ehFutura, ehHoje } from "../../utils/datas";
import { listarProjetos } from "../../utils/tarefas";
import { ConfirmModal } from "../ConfirmModal/ConfirmModal";
import { Header } from "../Header/Header";
import { SettingsModal } from "../SettingsModal/SettingsModal";
import { Sidebar } from "../Sidebar/Sidebar";
import { TaskModal } from "../TaskModal/TaskModal";
import "./Layout.css";

/** O que as páginas recebem do Layout pelo <Outlet context>. */
export type LayoutContext = {
  busca: string;
  abrirNovaTarefa: (sugestao?: Partial<NovaTarefa>) => void;
  abrirEdicao: (tarefa: Tarefa) => void;
  pedirExclusao: (tarefa: Tarefa) => void;
  abrirConfiguracoes: () => void;
};

type EstadoModalTarefa =
  | { aberto: false }
  | { aberto: true; tarefa: Tarefa | null; sugestao?: Partial<NovaTarefa> };

export function Layout() {
  const { tarefas, removerTarefa } = useTarefas();
  const [menuAberto, setMenuAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [modalTarefa, setModalTarefa] = useState<EstadoModalTarefa>({ aberto: false });
  const [tarefaParaExcluir, setTarefaParaExcluir] = useState<Tarefa | null>(null);
  const [configuracoesAbertas, setConfiguracoesAbertas] = useState(false);

  const abrirNovaTarefa = useCallback((sugestao?: Partial<NovaTarefa>) => {
    setModalTarefa({ aberto: true, tarefa: null, sugestao });
  }, []);

  const abrirEdicao = useCallback((tarefa: Tarefa) => {
    setModalTarefa({ aberto: true, tarefa });
  }, []);

  const contexto = useMemo<LayoutContext>(
    () => ({
      busca,
      abrirNovaTarefa,
      abrirEdicao,
      pedirExclusao: setTarefaParaExcluir,
      abrirConfiguracoes: () => setConfiguracoesAbertas(true),
    }),
    [busca, abrirNovaTarefa, abrirEdicao],
  );

  // Números ao lado de cada item do menu
  const contagens = useMemo(() => {
    const hoje = dataLocalISO();
    const pendentes = tarefas.filter((tarefa) => !tarefa.concluida);
    return {
      "/": pendentes.filter((t) => ehHoje(t.data, hoje) || ehAtrasada(t.data, hoje)).length,
      "/proximas": pendentes.filter((t) => ehFutura(t.data, hoje)).length,
      "/tarefas": pendentes.length,
    };
  }, [tarefas]);

  const projetos = useMemo(() => listarProjetos(tarefas), [tarefas]);

  return (
    <div className="app-layout">
      <Sidebar
        aberta={menuAberto}
        contagens={contagens}
        projetos={projetos}
        aoNovaTarefa={() => abrirNovaTarefa()}
        aoAbrirConfiguracoes={() => setConfiguracoesAbertas(true)}
        aoFechar={() => setMenuAberto(false)}
      />
      <div className="app-layout__content">
        <Header
          busca={busca}
          menuAberto={menuAberto}
          aoBuscar={setBusca}
          aoAbrirMenu={() => setMenuAberto(true)}
        />
        <main className="app-layout__main">
          <Outlet context={contexto} />
        </main>
      </div>

      {modalTarefa.aberto && (
        <TaskModal
          tarefa={modalTarefa.tarefa}
          sugestao={modalTarefa.sugestao}
          aoFechar={() => setModalTarefa({ aberto: false })}
        />
      )}

      {tarefaParaExcluir && (
        <ConfirmModal
          titulo="Excluir tarefa?"
          mensagem={`"${tarefaParaExcluir.titulo}" será excluída. Essa ação não pode ser desfeita.`}
          textoConfirmar="Excluir"
          aoConfirmar={async () => {
            if (tarefaParaExcluir._id) {
              await removerTarefa(tarefaParaExcluir._id);
            }
          }}
          aoFechar={() => setTarefaParaExcluir(null)}
        />
      )}

      {configuracoesAbertas && (
        <SettingsModal aoFechar={() => setConfiguracoesAbertas(false)} />
      )}
    </div>
  );
}
