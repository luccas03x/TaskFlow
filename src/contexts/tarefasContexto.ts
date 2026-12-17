import { createContext, useContext } from "react";
import type { Configuracao } from "../services/configuracao";
import type { NovaTarefa, Tarefa } from "../types/Tarefa";

export type TarefasContextType = {
  tarefas: Tarefa[];
  carregando: boolean;
  erro: string;
  configuracao: Configuracao;
  recarregar: () => void;
  adicionarTarefa: (novaTarefa: NovaTarefa) => Promise<void>;
  editarTarefa: (id: string, dados: NovaTarefa) => Promise<void>;
  alternarConclusao: (id: string) => Promise<void>;
  removerTarefa: (id: string) => Promise<void>;
  alterarConfiguracao: (configuracao: Configuracao) => void;
  restaurarExemplos: () => void;
};

export const TarefasContext = createContext<TarefasContextType | null>(null);

export function useTarefas() {
  const contexto = useContext(TarefasContext);

  if (!contexto) {
    throw new Error("useTarefas deve ser utilizado dentro de TarefasProvider.");
  }

  return contexto;
}
