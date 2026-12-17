import { PESO_PRIORIDADE, ROTULOS_PRIORIDADE } from "../types/Tarefa";
import type { Tarefa } from "../types/Tarefa";
import { normalizarData } from "./datas";

/** Remove acentos e deixa em minúsculas, para a busca não depender disso. */
export function normalizarTexto(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filtrarPorBusca(tarefas: Tarefa[], busca: string) {
  const termo = normalizarTexto(busca);

  if (!termo) {
    return tarefas;
  }

  return tarefas.filter((tarefa) =>
    normalizarTexto(
      [
        tarefa.titulo,
        tarefa.descricao,
        tarefa.projeto,
        ROTULOS_PRIORIDADE[tarefa.prioridade] ?? "",
      ].join(" "),
    ).includes(termo),
  );
}

/**
 * Pendentes primeiro, depois pelo prazo (as sem prazo no fim)
 * e, no mesmo dia, pela prioridade.
 */
export function ordenarTarefas(tarefas: Tarefa[]) {
  return [...tarefas].sort((a, b) => {
    if (a.concluida !== b.concluida) {
      return a.concluida ? 1 : -1;
    }

    const dataA = normalizarData(a.data) || "9999-99-99";
    const dataB = normalizarData(b.data) || "9999-99-99";

    if (dataA !== dataB) {
      return dataA < dataB ? -1 : 1;
    }

    return (
      (PESO_PRIORIDADE[a.prioridade] ?? 1) -
      (PESO_PRIORIDADE[b.prioridade] ?? 1)
    );
  });
}

/** Lista de projetos (sem repetir, ignorando maiúsculas) com o número de pendentes. */
export function listarProjetos(tarefas: Tarefa[]) {
  const projetos = new Map<string, { nome: string; pendentes: number }>();

  for (const tarefa of tarefas) {
    const nome = tarefa.projeto.trim();

    if (!nome) continue;

    const chave = normalizarTexto(nome);
    const projeto = projetos.get(chave) ?? { nome, pendentes: 0 };

    if (!tarefa.concluida) {
      projeto.pendentes += 1;
    }

    projetos.set(chave, projeto);
  }

  return [...projetos.values()].sort((a, b) =>
    a.nome.localeCompare(b.nome, "pt-BR"),
  );
}

export function mesmoProjeto(tarefa: Tarefa, projeto: string) {
  return normalizarTexto(tarefa.projeto) === normalizarTexto(projeto);
}
