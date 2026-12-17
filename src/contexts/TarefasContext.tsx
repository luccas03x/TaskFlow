import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { lerConfiguracao, salvarConfiguracao } from "../services/configuracao";
import type { Configuracao } from "../services/configuracao";
import {
  criarTarefaService,
  restaurarExemplosLocais,
} from "../services/tarefaService";
import type { NovaTarefa, Tarefa } from "../types/Tarefa";
import { TarefasContext } from "./tarefasContexto";
import { useToast } from "./toastContexto";

function semId({ _id, ...dados }: Tarefa): NovaTarefa {
  void _id;
  return dados;
}

export function TarefasProvider({ children }: Readonly<{ children: ReactNode }>) {
  const { mostrarToast } = useToast();
  const [configuracao, setConfiguracao] = useState(lerConfiguracao);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [versao, setVersao] = useState(0);

  const servico = useMemo(() => criarTarefaService(configuracao), [configuracao]);

  // Guarda a lista mais recente para as ações não usarem um estado antigo
  const tarefasRef = useRef(tarefas);
  useEffect(() => {
    tarefasRef.current = tarefas;
  }, [tarefas]);

  useEffect(() => {
    let cancelado = false;

    servico
      .listar()
      .then((dados) => {
        if (cancelado) return;
        setTarefas(dados);
        setErro("");
      })
      .catch(() => {
        if (cancelado) return;
        setTarefas([]);
        setErro(
          configuracao.modo === "api"
            ? "Não foi possível carregar as tarefas da API. O endereço do CrudCrud pode ter expirado: confira em Configurações."
            : "Não foi possível carregar as tarefas salvas neste navegador.",
        );
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    // Se a configuração mudar no meio do carregamento, ignora a resposta antiga
    return () => {
      cancelado = true;
    };
  }, [servico, configuracao.modo, versao]);

  const recarregar = useCallback(() => {
    setCarregando(true);
    setVersao((atual) => atual + 1);
  }, []);

  const adicionarTarefa = useCallback(
    async (novaTarefa: NovaTarefa) => {
      try {
        const criada = await servico.criar(novaTarefa);
        setTarefas((atuais) => [criada, ...atuais]);
        mostrarToast("Tarefa criada.");
      } catch (motivo) {
        mostrarToast("Não foi possível criar a tarefa.", "erro");
        throw motivo;
      }
    },
    [servico, mostrarToast],
  );

  const editarTarefa = useCallback(
    async (id: string, dados: NovaTarefa) => {
      try {
        const atualizada = await servico.atualizar(id, dados);
        setTarefas((atuais) =>
          atuais.map((tarefa) => (tarefa._id === id ? atualizada : tarefa)),
        );
        mostrarToast("Tarefa atualizada.");
      } catch (motivo) {
        mostrarToast("Não foi possível salvar as alterações.", "erro");
        throw motivo;
      }
    },
    [servico, mostrarToast],
  );

  const alternarConclusao = useCallback(
    async (id: string) => {
      const tarefaAtual = tarefasRef.current.find((tarefa) => tarefa._id === id);

      if (!tarefaAtual) return;

      const atualizada = { ...tarefaAtual, concluida: !tarefaAtual.concluida };

      // Atualiza a tela na hora e desfaz se a API falhar
      setTarefas((atuais) =>
        atuais.map((tarefa) => (tarefa._id === id ? atualizada : tarefa)),
      );

      try {
        await servico.atualizar(id, semId(atualizada));

        if (atualizada.concluida) {
          mostrarToast("Tarefa concluída.");
        }
      } catch {
        setTarefas((atuais) =>
          atuais.map((tarefa) => (tarefa._id === id ? tarefaAtual : tarefa)),
        );
        mostrarToast("Não foi possível atualizar a tarefa.", "erro");
      }
    },
    [servico, mostrarToast],
  );

  const removerTarefa = useCallback(
    async (id: string) => {
      try {
        await servico.excluir(id);
        setTarefas((atuais) => atuais.filter((tarefa) => tarefa._id !== id));
        mostrarToast("Tarefa excluída.");
      } catch (motivo) {
        mostrarToast("Não foi possível excluir a tarefa.", "erro");
        throw motivo;
      }
    },
    [servico, mostrarToast],
  );

  const alterarConfiguracao = useCallback((nova: Configuracao) => {
    salvarConfiguracao(nova);
    setCarregando(true);
    setConfiguracao(nova);
  }, []);

  const restaurarExemplos = useCallback(() => {
    setTarefas(restaurarExemplosLocais());
    setErro("");
    mostrarToast("Tarefas de exemplo restauradas.");
  }, [mostrarToast]);

  const valor = useMemo(
    () => ({
      tarefas,
      carregando,
      erro,
      configuracao,
      recarregar,
      adicionarTarefa,
      editarTarefa,
      alternarConclusao,
      removerTarefa,
      alterarConfiguracao,
      restaurarExemplos,
    }),
    [
      tarefas,
      carregando,
      erro,
      configuracao,
      recarregar,
      adicionarTarefa,
      editarTarefa,
      alternarConclusao,
      removerTarefa,
      alterarConfiguracao,
      restaurarExemplos,
    ],
  );

  return <TarefasContext.Provider value={valor}>{children}</TarefasContext.Provider>;
}
