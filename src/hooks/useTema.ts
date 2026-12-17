import { useEffect, useState } from "react";

export type Tema = "claro" | "escuro";

const CHAVE = "taskflow:tema";

/** Tema salvo; sem escolha salva, segue o tema do sistema. */
function temaInicial(): Tema {
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === "claro" || salvo === "escuro") return salvo;
  } catch {
    // localStorage indisponível: segue o sistema
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";
}

export function useTema() {
  const [tema, setTema] = useState<Tema>(temaInicial);

  // O atributo no <html> troca as variáveis de cor do CSS
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", tema === "escuro" ? "#0b1120" : "#4f46e5");
  }, [tema]);

  function alternarTema() {
    const novo = tema === "escuro" ? "claro" : "escuro";
    setTema(novo);

    try {
      localStorage.setItem(CHAVE, novo);
    } catch {
      // Sem localStorage, a escolha vale até recarregar a página
    }
  }

  return { tema, alternarTema };
}
