import { MapPinOff } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";

export function NotFound() {
  return (
    <EmptyState
      icone={MapPinOff}
      titulo="Página não encontrada"
      descricao="Esse endereço não existe no TaskFlow."
      acao={
        <Link className="botao botao--primario" to="/">
          Ir para Hoje
        </Link>
      }
    />
  );
}
