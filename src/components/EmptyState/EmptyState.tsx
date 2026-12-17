import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import "./EmptyState.css";

type EmptyStateProps = {
  icone: LucideIcon;
  titulo: string;
  descricao: string;
  acao?: ReactNode;
};

export function EmptyState({ icone: Icone, titulo, descricao, acao }: Readonly<EmptyStateProps>) {
  return (
    <div className="empty-state">
      <span className="empty-state__icone">
        <Icone size={26} />
      </span>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
      {acao}
    </div>
  );
}
