import axios from "axios";
import { criarTarefasDeExemplo } from "../data/tarefasIniciais";
import type { NovaTarefa, Tarefa } from "../types/Tarefa";
import type { Configuracao } from "./configuracao";
import { limparApiUrl } from "./configuracao";

/**
 * Camada de acesso aos dados. Os componentes não sabem se as tarefas
 * estão no navegador ou numa API: eles só chamam estas funções.
 */
export type TarefaService = {
  listar: () => Promise<Tarefa[]>;
  criar: (tarefa: NovaTarefa) => Promise<Tarefa>;
  atualizar: (id: string, tarefa: NovaTarefa) => Promise<Tarefa>;
  excluir: (id: string) => Promise<void>;
};

/* ---------- API REST (CrudCrud) ---------- */

const RECURSO = "/tarefas";

function criarServicoApi(apiUrl: string): TarefaService {
  const api = axios.create({ baseURL: limparApiUrl(apiUrl), timeout: 10000 });

  return {
    async listar() {
      const resposta = await api.get<Tarefa[]>(RECURSO);
      return Array.isArray(resposta.data) ? resposta.data : [];
    },

    async criar(tarefa) {
      const resposta = await api.post<Tarefa>(RECURSO, tarefa);
      return resposta.data;
    },

    async atualizar(id, tarefa) {
      // O CrudCrud não aceita o _id no corpo do PUT e responde sem corpo,
      // por isso a tarefa atualizada é montada aqui.
      await api.put(`${RECURSO}/${id}`, tarefa);
      return { ...tarefa, _id: id };
    },

    async excluir(id) {
      await api.delete(`${RECURSO}/${id}`);
    },
  };
}

/* ---------- Navegador (localStorage) ---------- */

const CHAVE_LOCAL = "taskflow:tarefas";

function lerLocal(): Tarefa[] | null {
  try {
    const salvas = localStorage.getItem(CHAVE_LOCAL);
    return salvas ? (JSON.parse(salvas) as Tarefa[]) : null;
  } catch {
    return null;
  }
}

function gravarLocal(tarefas: Tarefa[]) {
  localStorage.setItem(CHAVE_LOCAL, JSON.stringify(tarefas));
}

function novoId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function restaurarExemplosLocais() {
  const tarefas = criarTarefasDeExemplo().map((tarefa) => ({
    ...tarefa,
    _id: novoId(),
  }));
  gravarLocal(tarefas);
  return tarefas;
}

const servicoLocal: TarefaService = {
  async listar() {
    // Na primeira visita, começa com algumas tarefas de exemplo
    return lerLocal() ?? restaurarExemplosLocais();
  },

  async criar(tarefa) {
    const criada = { ...tarefa, _id: novoId() };
    gravarLocal([criada, ...(lerLocal() ?? [])]);
    return criada;
  },

  async atualizar(id, tarefa) {
    const atualizada = { ...tarefa, _id: id };
    gravarLocal(
      (lerLocal() ?? []).map((atual) => (atual._id === id ? atualizada : atual)),
    );
    return atualizada;
  },

  async excluir(id) {
    gravarLocal((lerLocal() ?? []).filter((tarefa) => tarefa._id !== id));
  },
};

export function criarTarefaService(configuracao: Configuracao): TarefaService {
  if (configuracao.modo === "api" && configuracao.apiUrl.trim()) {
    return criarServicoApi(configuracao.apiUrl);
  }

  return servicoLocal;
}

/** Testa se o endereço da API responde, antes de salvar nas configurações. */
export async function testarApi(apiUrl: string) {
  await criarServicoApi(apiUrl).listar();
}
