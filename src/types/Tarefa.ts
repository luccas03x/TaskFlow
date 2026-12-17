export type Prioridade = "high" | "medium" | "low";

export type Tarefa = {
  _id?: string;
  titulo: string;
  descricao: string;
  data: string;
  prioridade: Prioridade;
  projeto: string;
  concluida: boolean;
};

/** Tarefa antes de ser salva: o _id é criado pelo armazenamento. */
export type NovaTarefa = Omit<Tarefa, "_id">;

export const ROTULOS_PRIORIDADE: Record<Prioridade, string> = {
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

export const PESO_PRIORIDADE: Record<Prioridade, number> = {
  high: 0,
  medium: 1,
  low: 2,
};
