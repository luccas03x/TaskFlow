import { HashRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { TarefasProvider } from "./contexts/TarefasContext";
import { ToastProvider } from "./contexts/ToastContext";
import { Completed } from "./pages/Completed";
import { NotFound } from "./pages/NotFound";
import { Project } from "./pages/Project";
import { Tasks } from "./pages/Tasks";
import { Today } from "./pages/Today";
import { Upcoming } from "./pages/Upcoming";

// HashRouter (endereços com #) porque o GitHub Pages não sabe
// redirecionar rotas como /proximas para o index.html
export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <TarefasProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Today />} />
              <Route path="/proximas" element={<Upcoming />} />
              <Route path="/tarefas" element={<Tasks />} />
              <Route path="/concluidas" element={<Completed />} />
              <Route path="/projetos/:projeto" element={<Project />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </TarefasProvider>
      </ToastProvider>
    </HashRouter>
  );
}
