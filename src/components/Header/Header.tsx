import { Menu, Search, X } from "lucide-react";
import "./Header.css";

type HeaderProps = {
  busca: string;
  menuAberto: boolean;
  aoBuscar: (texto: string) => void;
  aoAbrirMenu: () => void;
};

export function Header({
  busca,
  menuAberto,
  aoBuscar,
  aoAbrirMenu,
}: Readonly<HeaderProps>) {
  return (
    <header className="header">
      <button
        className="header__menu"
        type="button"
        aria-label="Abrir menu"
        aria-controls="menu-principal"
        aria-expanded={menuAberto}
        onClick={aoAbrirMenu}
      >
        <Menu size={20} />
      </button>
      <div className="header__search" role="search">
        <Search size={18} />
        <input
          type="text"
          value={busca}
          onChange={(evento) => aoBuscar(evento.target.value)}
          onKeyDown={(evento) => {
            if (evento.key === "Escape") aoBuscar("");
          }}
          placeholder="Buscar tarefas..."
          aria-label="Buscar tarefas"
        />
        {busca && (
          <button
            className="header__limpar"
            type="button"
            aria-label="Limpar busca"
            onClick={() => aoBuscar("")}
          >
            <X size={16} />
          </button>
        )}
      </div>
    </header>
  );
}
