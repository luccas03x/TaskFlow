import { Hash } from "lucide-react";
import { NavLink } from "react-router-dom";
import "./ProjectList.css";

type Projeto = {
  nome: string;
  pendentes: number;
};

type ProjectListProps = {
  projetos: Projeto[];
  aoNavegar: () => void;
};

function ProjectItem({ projeto, aoNavegar }: Readonly<{ projeto: Projeto; aoNavegar: () => void }>) {
  return (
    <NavLink
      to={`/projetos/${encodeURIComponent(projeto.nome)}`}
      onClick={aoNavegar}
      className={({ isActive }) =>
        isActive ? "project-item project-item--active" : "project-item"
      }
    >
      <Hash size={16} />
      <span>{projeto.nome}</span>
      {projeto.pendentes > 0 && <small>{projeto.pendentes}</small>}
    </NavLink>
  );
}

export function ProjectList({ projetos, aoNavegar }: Readonly<ProjectListProps>) {
  return (
    <div className="project-list">
      <h2>Projetos</h2>
      {projetos.length === 0 ? (
        <p>Os projetos que você usar nas tarefas aparecem aqui.</p>
      ) : (
        <nav aria-label="Projetos">
          {projetos.map((projeto) => (
            <ProjectItem key={projeto.nome} projeto={projeto} aoNavegar={aoNavegar} />
          ))}
        </nav>
      )}
    </div>
  );
}
