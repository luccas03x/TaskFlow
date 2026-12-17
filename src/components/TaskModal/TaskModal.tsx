import { useMemo } from "react";
import { useTarefas } from "../../contexts/tarefasContexto";
import type { NovaTarefa, Tarefa } from "../../types/Tarefa";
import { dataLocalISO } from "../../utils/datas";
import { listarProjetos } from "../../utils/tarefas";
import { Modal } from "../Modal/Modal";
import { TaskForm } from "../TaskForm/TaskForm";

type TaskModalProps = {
  /** Sem tarefa: cria uma nova. Com tarefa: edita essa tarefa. */
  tarefa: Tarefa | null;
  /** Valores sugeridos para uma tarefa nova (ex.: o projeto da página aberta). */
  sugestao?: Partial<NovaTarefa>;
  aoFechar: () => void;
};

export function TaskModal({ tarefa, sugestao, aoFechar }: Readonly<TaskModalProps>) {
  const { tarefas, adicionarTarefa, editarTarefa } = useTarefas();
  const editando = Boolean(tarefa?._id);

  const projetos = useMemo(
    () => listarProjetos(tarefas).map((projeto) => projeto.nome),
    [tarefas],
  );

  const valoresIniciais: NovaTarefa = tarefa
    ? {
        titulo: tarefa.titulo,
        descricao: tarefa.descricao ?? "",
        data: tarefa.data ?? "",
        prioridade: tarefa.prioridade ?? "medium",
        projeto: tarefa.projeto ?? "",
        concluida: tarefa.concluida,
      }
    : {
        titulo: "",
        descricao: "",
        data: dataLocalISO(),
        prioridade: "medium",
        projeto: "",
        concluida: false,
        ...sugestao,
      };

  async function salvar(dados: NovaTarefa) {
    if (tarefa?._id) {
      await editarTarefa(tarefa._id, dados);
    } else {
      await adicionarTarefa(dados);
    }
    aoFechar();
  }

  return (
    <Modal titulo={editando ? "Editar tarefa" : "Nova tarefa"} aoFechar={aoFechar}>
      <TaskForm
        valoresIniciais={valoresIniciais}
        projetosExistentes={projetos}
        textoSalvar={editando ? "Salvar alterações" : "Criar tarefa"}
        aoSalvar={salvar}
        aoCancelar={aoFechar}
      />
    </Modal>
  );
}
