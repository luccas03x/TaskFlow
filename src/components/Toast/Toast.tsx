import { CircleAlert, CircleCheck, X } from "lucide-react";
import type { TipoToast } from "../../contexts/toastContexto";
import "./Toast.css";

export type ToastItem = {
  id: number;
  mensagem: string;
  tipo: TipoToast;
};

type ToastProps = {
  toasts: ToastItem[];
  aoFechar: (id: number) => void;
};

export function Toast({ toasts, aoFechar }: Readonly<ToastProps>) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast toast--${toast.tipo}`}
          role={toast.tipo === "erro" ? "alert" : "status"}
        >
          {toast.tipo === "erro" ? <CircleAlert size={18} /> : <CircleCheck size={18} />}
          <span>{toast.mensagem}</span>
          <button type="button" aria-label="Fechar aviso" onClick={() => aoFechar(toast.id)}>
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
