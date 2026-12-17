import { useState } from "react";
import type { FormEvent } from "react";
import { useTarefas } from "../../contexts/tarefasContexto";
import { limparApiUrl } from "../../services/configuracao";
import type { ModoArmazenamento } from "../../services/configuracao";
import { testarApi } from "../../services/tarefaService";
import { Modal } from "../Modal/Modal";
import "./SettingsModal.css";

type SettingsModalProps = {
  aoFechar: () => void;
};

export function SettingsModal({ aoFechar }: Readonly<SettingsModalProps>) {
  const { configuracao, alterarConfiguracao, restaurarExemplos } = useTarefas();
  const [modo, setModo] = useState<ModoArmazenamento>(configuracao.modo);
  const [apiUrl, setApiUrl] = useState(configuracao.apiUrl);
  const [testando, setTestando] = useState(false);
  const [erro, setErro] = useState("");

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro("");

    if (modo === "local") {
      alterarConfiguracao({ modo, apiUrl });
      aoFechar();
      return;
    }

    const url = limparApiUrl(apiUrl);

    if (!/^https?:\/\/\S+$/.test(url)) {
      setErro("Informe um endereço que comece com https://");
      return;
    }

    try {
      setTestando(true);
      await testarApi(url);
      alterarConfiguracao({ modo, apiUrl: url });
      aoFechar();
    } catch {
      setTestando(false);
      setErro(
        "A API não respondeu. Confira o endereço ou gere um novo no crudcrud.com (eles expiram depois de um tempo).",
      );
    }
  }

  return (
    <Modal titulo="Configurações" aoFechar={aoFechar}>
      <form className="settings" onSubmit={salvar} noValidate>
        <fieldset className="settings__opcoes">
          <legend>Onde salvar as tarefas</legend>

          <label className={modo === "local" ? "settings__opcao settings__opcao--ativa" : "settings__opcao"}>
            <input
              type="radio"
              name="modo"
              value="local"
              checked={modo === "local"}
              onChange={() => setModo("local")}
            />
            <span>
              <strong>Neste navegador</strong>
              <small>As tarefas ficam salvas no localStorage. Não precisa de conta nem de internet.</small>
            </span>
          </label>

          <label className={modo === "api" ? "settings__opcao settings__opcao--ativa" : "settings__opcao"}>
            <input
              type="radio"
              name="modo"
              value="api"
              checked={modo === "api"}
              onChange={() => setModo("api")}
            />
            <span>
              <strong>API REST (CrudCrud)</strong>
              <small>As tarefas vão para uma API com GET, POST, PUT e DELETE, usando o Axios.</small>
            </span>
          </label>
        </fieldset>

        {modo === "api" && (
          <label className="settings__campo">
            <span>Endereço da API</span>
            <input
              type="url"
              value={apiUrl}
              onChange={(evento) => {
                setApiUrl(evento.target.value);
                setErro("");
              }}
              placeholder="https://crudcrud.com/api/seu-codigo"
            />
            <small>
              Gere um endereço gratuito em{" "}
              <a href="https://crudcrud.com/" target="_blank" rel="noreferrer">
                crudcrud.com
              </a>{" "}
              e cole aqui.
            </small>
          </label>
        )}

        {erro && <p className="settings__erro" role="alert">{erro}</p>}

        {modo === "local" && configuracao.modo === "local" && (
          <div className="settings__extra">
            <span>Quer começar de novo com as tarefas de exemplo?</span>
            <button
              className="botao botao--secundario"
              type="button"
              onClick={() => {
                restaurarExemplos();
                aoFechar();
              }}
            >
              Restaurar exemplos
            </button>
          </div>
        )}

        <div className="modal__actions">
          <button className="botao botao--secundario" type="button" onClick={aoFechar}>
            Cancelar
          </button>
          <button className="botao botao--primario" type="submit" disabled={testando}>
            {testando ? "Testando conexão..." : "Salvar"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
