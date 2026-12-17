import { Moon } from "lucide-react";
import { useTema } from "../../hooks/useTema";
import "./ThemeSwitch.css";

export function ThemeSwitch() {
  const { tema, alternarTema } = useTema();
  const escuro = tema === "escuro";

  return (
    <button
      className="theme-switch"
      type="button"
      role="switch"
      aria-checked={escuro}
      onClick={alternarTema}
    >
      <Moon size={19} />
      <span>Modo escuro</span>
      <span className="theme-switch__trilho" aria-hidden="true">
        <span className="theme-switch__bolinha" />
      </span>
    </button>
  );
}
