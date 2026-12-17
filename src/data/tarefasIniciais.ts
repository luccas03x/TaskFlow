import type { NovaTarefa } from "../types/Tarefa";
import { dataLocalISO, somarDias } from "../utils/datas";

/**
 * Tarefas de exemplo usadas na primeira vez que o app abre no modo local.
 * As datas são calculadas a partir de hoje, para sempre aparecer algo
 * em "Hoje" e em "Próximas".
 */
export function criarTarefasDeExemplo(): NovaTarefa[] {
  const hoje = dataLocalISO();

  return [
    {
      titulo: "Revisar proposta comercial",
      descricao: "Conferir valores e prazos antes de enviar para o cliente.",
      data: hoje,
      prioridade: "high",
      projeto: "Comercial",
      concluida: false,
    },
    {
      titulo: "Responder e-mails do suporte",
      descricao: "Priorizar os chamados abertos há mais de dois dias.",
      data: hoje,
      prioridade: "medium",
      projeto: "Suporte",
      concluida: false,
    },
    {
      titulo: "Enviar relatório semanal",
      descricao: "Juntar os números da semana e mandar para a equipe.",
      data: somarDias(hoje, -1),
      prioridade: "medium",
      projeto: "Interno",
      concluida: false,
    },
    {
      titulo: "Preparar apresentação do projeto",
      descricao: "Organizar os principais resultados em slides.",
      data: somarDias(hoje, 2),
      prioridade: "high",
      projeto: "Projeto Atlas",
      concluida: false,
    },
    {
      titulo: "Marcar reunião de alinhamento",
      descricao: "",
      data: somarDias(hoje, 5),
      prioridade: "low",
      projeto: "Projeto Atlas",
      concluida: false,
    },
    {
      titulo: "Atualizar documentação",
      descricao: "Registrar as últimas alterações feitas no sistema.",
      data: somarDias(hoje, -2),
      prioridade: "low",
      projeto: "Interno",
      concluida: true,
    },
  ];
}
