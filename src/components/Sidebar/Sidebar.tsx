import { CalendarDays, CircleCheckBig, Inbox, Plus, Settings, Sun, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Logo } from "../Logo/Logo";
import { ProjectList } from "../ProjectList/ProjectList";
import { ThemeSwitch } from "../ThemeSwitch/ThemeSwitch";
import "./Sidebar.css";

const itensMenu = [
  { titulo: "Hoje", caminho: "/", icone: Sun },
  { titulo: "Próximas", caminho: "/proximas", icone: CalendarDays },
  { titulo: "Todas as tarefas", caminho: "/tarefas", icone: Inbox },
  { titulo: "Concluídas", caminho: "/concluidas", icone: CircleCheckBig },
];

type SidebarProps = {
  aberta: boolean;
  contagens: Record<string, number>;
  projetos: { nome: string; pendentes: number }[];
  aoNovaTarefa: () => void;
  aoAbrirConfiguracoes: () => void;
  aoFechar: () => void;
};

export function Sidebar({
  aberta,
  contagens,
  projetos,
  aoNovaTarefa,
  aoAbrirConfiguracoes,
  aoFechar,
}: Readonly<SidebarProps>) {
  return (
    <>
      {/* Fundo escuro que fecha o menu no celular */}
      <div
        className={aberta ? "sidebar-overlay sidebar-overlay--visivel" : "sidebar-overlay"}
        onClick={aoFechar}
        aria-hidden="true"
      />
      <aside className={aberta ? "sidebar sidebar--open" : "sidebar"} id="menu-principal">
        <div className="sidebar__brand">
          <Logo tamanho={42} />
          <div>
            <strong>TaskFlow</strong>
            <span>Gerenciador de tarefas</span>
          </div>
          <button className="sidebar__fechar" type="button" aria-label="Fechar menu" onClick={aoFechar}>
            <X size={20} />
          </button>
        </div>
        <button
          className="sidebar__new-task"
          type="button"
          onClick={() => {
            aoFechar();
            aoNovaTarefa();
          }}
        >
          <Plus size={18} />
          Nova tarefa
        </button>
        <nav className="sidebar__nav" aria-label="Visões">
          {itensMenu.map((item) => {
            const Icone = item.icone;
            const contagem = contagens[item.caminho] ?? 0;
            return (
              <NavLink
                key={item.caminho}
                to={item.caminho}
                end
                onClick={aoFechar}
                className={({ isActive }) =>
                  isActive ? "sidebar__link sidebar__link--active" : "sidebar__link"
                }
              >
                <Icone size={19} />
                <span>{item.titulo}</span>
                {contagem > 0 && <small>{contagem}</small>}
              </NavLink>
            );
          })}
        </nav>
        <ProjectList projetos={projetos} aoNavegar={aoFechar} />
        <ThemeSwitch />
        <button
          className="sidebar__link sidebar__configuracoes"
          type="button"
          onClick={() => {
            aoFechar();
            aoAbrirConfiguracoes();
          }}
        >
          <Settings size={19} />
          <span>Configurações</span>
        </button>
      </aside>
    </>
  );
}
