import { useState } from "react";
import { Modal } from "../Modal/Modal";
import "./ConfirmModal.css";

type ConfirmModalProps = {
  titulo: string;
  mensagem: string;
  textoConfirmar: string;
  aoConfirmar: () => Promise<void>;
  aoFechar: () => void;
};

export function ConfirmModal({
  titulo,
  mensagem,
  textoConfirmar,
  aoConfirmar,
  aoFechar,
}: Readonly<ConfirmModalProps>) {
  const [processando, setProcessando] = useState(false);

  async function confirmar() {
    try {
      setProcessando(true);
      await aoConfirmar();
      aoFechar();
    } catch {
      setProcessando(false);
    }
  }

  return (
    <Modal titulo={titulo} aoFechar={aoFechar} tamanho="pequeno">
      <p className="confirm-modal__mensagem">{mensagem}</p>
      <div className="modal__actions">
        <button className="botao botao--secundario" type="button" onClick={aoFechar}>
          Cancelar
        </button>
        <button
          className="botao botao--perigo"
          type="button"
          onClick={confirmar}
          disabled={processando}
        >
          {processando ? "Excluindo..." : textoConfirmar}
        </button>
      </div>
    </Modal>
  );
}
