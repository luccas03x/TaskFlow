import { useState } from "react";
import type { FormEvent } from "react";
import type { NovaTarefa, Prioridade } from "../../types/Tarefa";
import "./TaskForm.css";

type TaskFormProps = {
  valoresIniciais: NovaTarefa;
  projetosExistentes: string[];
  textoSalvar: string;
  aoSalvar: (tarefa: NovaTarefa) => Promise<void>;
  aoCancelar: () => void;
};

export function TaskForm({
  valoresIniciais,
  projetosExistentes,
  textoSalvar,
  aoSalvar,
  aoCancelar,
}: Readonly<TaskFormProps>) {
  const [formulario, setFormulario] = useState<NovaTarefa>(valoresIniciais);
  const [salvando, setSalvando] = useState(false);
  const [erroTitulo, setErroTitulo] = useState("");

  function alterarCampo<Campo extends keyof NovaTarefa>(campo: Campo, valor: NovaTarefa[Campo]) {
    setFormulario((estadoAtual) => ({ ...estadoAtual, [campo]: valor }));
  }

  async function enviarFormulario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const titulo = formulario.titulo.trim();

    if (!titulo) {
      setErroTitulo("Dê um título para a tarefa.");
      return;
    }

    try {
      setSalvando(true);
      await aoSalvar({
        ...formulario,
        titulo,
        descricao: formulario.descricao.trim(),
        projeto: formulario.projeto.trim(),
      });
    } catch {
      // O aviso de erro já aparece no toast; o formulário continua aberto
      setSalvando(false);
    }
  }

  return (
    <form className="task-form" onSubmit={enviarFormulario} noValidate>
      <label>
        <span>Título</span>
        <input
          maxLength={100}
          value={formulario.titulo}
          onChange={(evento) => {
            alterarCampo("titulo", evento.target.value);
            setErroTitulo("");
          }}
          placeholder="Ex.: Revisar proposta comercial"
          aria-invalid={erroTitulo ? true : undefined}
          aria-describedby={erroTitulo ? "erro-titulo" : undefined}
        />
        {erroTitulo && (
          <small id="erro-titulo" className="task-form__erro">
            {erroTitulo}
          </small>
        )}
      </label>
      <label>
        <span>Descrição</span>
        <textarea
          rows={3}
          maxLength={400}
          value={formulario.descricao}
          onChange={(evento) => alterarCampo("descricao", evento.target.value)}
          placeholder="Adicione contexto ou observações"
        />
      </label>
      <div className="task-form__linha">
        <label>
          <span>Prazo</span>
          <input
            type="date"
            value={formulario.data}
            onChange={(evento) => alterarCampo("data", evento.target.value)}
          />
        </label>
        <label>
          <span>Prioridade</span>
          <select
            value={formulario.prioridade}
            onChange={(evento) => alterarCampo("prioridade", evento.target.value as Prioridade)}
          >
            <option value="high">Alta</option>
            <option value="medium">Média</option>
            <option value="low">Baixa</option>
          </select>
        </label>
      </div>
      <label>
        <span>Projeto</span>
        <input
          maxLength={40}
          list="lista-projetos"
          value={formulario.projeto}
          onChange={(evento) => alterarCampo("projeto", evento.target.value)}
          placeholder="Ex.: Projeto Atlas"
        />
        <datalist id="lista-projetos">
          {projetosExistentes.map((projeto) => (
            <option key={projeto} value={projeto} />
          ))}
        </datalist>
      </label>
      <div className="modal__actions">
        <button className="botao botao--secundario" type="button" onClick={aoCancelar}>
          Cancelar
        </button>
        <button className="botao botao--primario" type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : textoSalvar}
        </button>
      </div>
    </form>
  );
}
