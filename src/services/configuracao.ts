/**
 * Onde as tarefas ficam salvas:
 * - "local": no próprio navegador (localStorage). Funciona sem internet e sem conta.
 * - "api": numa API REST, como o CrudCrud.
 *
 * A escolha feita na tela de Configurações fica salva no navegador.
 * Sem escolha salva, o app usa a VITE_API_URL do .env, se existir,
 * ou o modo local.
 */
export type ModoArmazenamento = "local" | "api";

export type Configuracao = {
  modo: ModoArmazenamento;
  apiUrl: string;
};

const CHAVE = "taskflow:configuracao";

function configuracaoPadrao(): Configuracao {
  const apiUrl = (import.meta.env.VITE_API_URL ?? "").trim();
  return { modo: apiUrl ? "api" : "local", apiUrl };
}

export function lerConfiguracao(): Configuracao {
  try {
    const salva = localStorage.getItem(CHAVE);

    if (salva) {
      const dados = JSON.parse(salva) as Partial<Configuracao>;

      if (dados.modo === "local" || dados.modo === "api") {
        return { modo: dados.modo, apiUrl: dados.apiUrl ?? "" };
      }
    }
  } catch {
    // localStorage indisponível ou com dado inválido: usa o padrão
  }

  return configuracaoPadrao();
}

export function salvarConfiguracao(configuracao: Configuracao) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(configuracao));
  } catch {
    // Sem localStorage, a escolha vale só até recarregar a página
  }
}

/** Tira espaços e a barra do fim, e aceita o endereço com /tarefas no final. */
export function limparApiUrl(url: string) {
  return url.trim().replace(/\/+$/, "").replace(/\/tarefas$/, "");
}
