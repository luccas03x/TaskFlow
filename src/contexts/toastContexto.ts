import { createContext, useContext } from "react";

export type TipoToast = "sucesso" | "erro";

export type ToastContextType = {
  mostrarToast: (mensagem: string, tipo?: TipoToast) => void;
};

export const ToastContext = createContext<ToastContextType | null>(null);

export function useToast() {
  const contexto = useContext(ToastContext);

  if (!contexto) {
    throw new Error("useToast deve ser utilizado dentro de ToastProvider.");
  }

  return contexto;
}
