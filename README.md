<h1 align="center">TaskFlow</h1>
<p align="center"><i>Um gerenciador de tarefas em React e TypeScript, com visões de hoje, próximas, concluídas e por projeto</i></p>

<p align="center">
  <img src="img/banner.png" alt="Telas do TaskFlow: a página Hoje no computador, com os indicadores e as tarefas do dia, e a página Próximas no celular" width="100%">
</p>

<p align="center">
  <a href="https://luccas03x.github.io/TaskFlow/"><b>🔗 Abrir o TaskFlow no navegador</b></a>
</p>

---

## 📌 Sobre o projeto

O **TaskFlow** é um gerenciador de tarefas feito em **React** com **TypeScript**. Ele foi feito como **projeto de A3** na **Universidade São Judas Tadeu**, em **2025**, de forma individual. A proposta era partir de um protótipo visual e transformá-lo numa aplicação organizada em páginas, componentes, estado e serviços, com navegação entre páginas e comunicação com uma API REST.

O app tem:

- **Hoje**, com as tarefas que vencem no dia e as que ficaram atrasadas
- **Próximas**, com as tarefas dos próximos dias
- **Todas as tarefas** e **Concluídas**
- **Projetos**: cada projeto usado nas tarefas aparece no menu e tem a sua própria página
- **Criar, editar, concluir, reabrir e excluir** tarefas, com confirmação antes de excluir
- **Busca** por título, descrição, projeto ou prioridade, sem depender de acentos
- **Indicadores** com o número de tarefas para hoje, atrasadas, próximas e concluídas, e uma barra de progresso
- **Prazo e prioridade** destacados em cada tarefa: atrasada em vermelho, "Hoje", "Amanhã" ou a data
- **Avisos** (toasts) quando uma tarefa é criada, salva ou excluída, ou quando algo dá errado
- **Duas formas de salvar**: no próprio navegador ou numa API REST (CrudCrud), escolhidas em **Configurações**
- **Modo claro e modo escuro**, com um botão no menu. Na primeira visita, o app segue o tema do sistema
- **Layout responsivo**, com menu lateral que abre por um botão no celular

> ⚠️ **Projeto do A3 de 2025, revisado em 2026.** Na versão entregue, a busca e o botão de editar não funcionavam direito, o menu sumia no celular e o app parava quando o endereço do CrudCrud expirava. Na revisão, que fiz com a ajuda do Claude, corrigi esses problemas, terminei os componentes que tinham ficado só no planejamento e publiquei o app no GitHub Pages.

## 🧩 De onde veio a ideia

O TaskFlow não começou do zero. Antes dele, eu tinha feito dois projetos de lista em cursos da [Rocketseat](https://www.rocketseat.com.br/), e eles me ajudaram tanto na ideia quanto no código:

- **[Goal Tracker](https://github.com/luccas03x/Goal-Tracker)** (NLW Pocket: JavaScript): um app de terminal em que você cadastra metas, marca as que já cumpriu, vê as realizadas e as abertas e apaga as que não quer mais. Dele vieram a ideia de **concluir e reabrir** itens e de separar o que já foi feito do que falta, e a lógica de trabalhar com uma lista de objetos usando `filter`, `find` e `map` e salvar tudo em JSON.
- **[To Do List API](https://github.com/luccas03x/To-Do-List-API)** (curso de Java): uma API REST de tarefas em Java com Spring Boot. Dela veio o **formato da tarefa**, com título, descrição, prazo e prioridade, e a ideia de deixar a parte que guarda os dados separada do resto do app, com rotas para listar, criar e atualizar. No TaskFlow, isso virou a camada de serviços que conversa com a API REST.

O TaskFlow é uma mistura dos dois, só que melhorada. Ele dá uma tela de verdade para as tarefas da API, traz o concluir e o apagar do Goal Tracker (que faltavam na API) e acrescenta coisas que nenhum dos dois tinha: projetos, busca, tarefas de hoje e atrasadas, indicadores de progresso, modo escuro e uso no celular.

## 💾 Onde as tarefas ficam salvas

O app pode salvar as tarefas de duas formas. A escolha fica em **Configurações**.

| Modo | Como funciona |
|---|---|
| **Neste navegador** (padrão) | As tarefas ficam no `localStorage`. Funciona sem conta e sem internet. |
| **API REST (CrudCrud)** | As tarefas vão para o [CrudCrud](https://crudcrud.com/) com `GET`, `POST`, `PUT` e `DELETE`, usando o Axios. |

O endereço do CrudCrud é gratuito, mas expira depois de um tempo. Quando isso acontece, é só gerar um novo e trocar nas Configurações.

## 🛠️ Tecnologias

- React 19 e TypeScript
- Vite (ambiente de desenvolvimento e build)
- React Router (navegação entre as páginas)
- Axios (requisições para a API)
- Context API (estado compartilhado)
- Lucide React (ícones)
- CSS puro, com variáveis CSS
- `localStorage` e [CrudCrud](https://crudcrud.com/) (armazenamento)
- ESLint
- GitHub Pages para publicar

## 📁 Estrutura

```
TaskFlow/
├── src/
│   ├── components/
│   │   ├── Layout/          # junta o menu, o cabeçalho, a página e os modais
│   │   ├── Sidebar/         # menu lateral
│   │   ├── Header/          # busca e botão do menu no celular
│   │   ├── TaskList/        # lista de tarefas
│   │   ├── TaskCard/        # uma tarefa
│   │   ├── TaskForm/        # formulário de criar e editar
│   │   ├── TaskModal/       # modal com o formulário
│   │   ├── TaskIndicators/  # indicadores e barra de progresso
│   │   ├── ProjectList/     # projetos no menu
│   │   ├── ConfirmModal/    # confirmação antes de excluir
│   │   ├── SettingsModal/   # onde salvar as tarefas
│   │   ├── Modal/           # base dos modais (Esc, clicar fora, foco)
│   │   ├── EmptyState/      # tela de "nada por aqui"
│   │   ├── Toast/           # avisos
│   │   ├── ThemeSwitch/     # botão do modo escuro
│   │   └── Logo/
│   ├── pages/               # Hoje, Próximas, Todas, Concluídas, Projeto e 404
│   ├── contexts/            # estado das tarefas e dos avisos
│   ├── hooks/               # tema claro e escuro
│   ├── services/            # acesso aos dados (navegador ou API)
│   ├── data/                # tarefas de exemplo
│   ├── utils/               # datas, busca e ordenação
│   ├── types/               # tipo Tarefa
│   └── styles/              # variáveis e estilos globais
├── docs/                    # versão publicada no GitHub Pages (gerada pelo build)
├── img/                     # imagens do README
├── .env.example             # modelo do arquivo com o endereço da API
└── package.json
```

## ▶️ Como executar

### No navegador

É só abrir o [link do app](https://luccas03x.github.io/TaskFlow/). As tarefas ficam salvas no seu navegador. Para testar a API, abra **Configurações** e cole um endereço do [CrudCrud](https://crudcrud.com/).

### No computador

Você vai precisar do [Node.js](https://nodejs.org/) 22 ou superior (ou o 20.19+).

1. Clone o repositório e entre na pasta:
   ```bash
   git clone https://github.com/luccas03x/TaskFlow.git
   cd TaskFlow
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. **(Opcional) Configure a API.** Copie o `.env.example` com o nome `.env` e coloque o endereço do CrudCrud:
   ```
   VITE_API_URL=https://crudcrud.com/api/seu-codigo
   ```
   Sem o `.env`, o app salva as tarefas no navegador.
4. Rode o projeto:
   ```bash
   npm run dev
   ```
   Depois, é só acessar o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Para conferir o código com o ESLint, use `npm run lint`.

O app usa endereços com `#` (como `/#/proximas`), porque o GitHub Pages não sabe abrir direto uma página de um app React. Assim, dá para recarregar qualquer página sem cair num erro 404.

## 🔧 O que mudou na revisão

- **Menu no celular:** o menu lateral sumia em telas pequenas e não tinha botão para abrir. Agora tem.
- **Busca:** o campo existia, mas não filtrava nada. Agora busca por título, descrição, projeto e prioridade.
- **Edição:** o botão de editar não fazia nada. Agora abre o formulário já preenchido.
- **Tarefas atrasadas:** sumiam de "Hoje" e de "Próximas". Agora aparecem em "Hoje", marcadas como atrasadas.
- **CrudCrud:** quando o endereço expirava, o app parava. Agora ele funciona salvando no navegador, e o endereço pode ser trocado nas Configurações.

Também terminei os componentes que tinham ficado só no planejamento (indicadores, projetos, confirmação, configurações e avisos), coloquei o modo escuro e publiquei o app no GitHub Pages.

## 🤖 Uso de IA no desenvolvimento

A revisão deste projeto foi feita com a ajuda do Claude. Ele me ajudou a:

- revisar o código original e encontrar os problemas listados em [O que mudou na revisão](#-o-que-mudou-na-revisão);
- fazer a busca, a edição, o modo navegador e a tela de Configurações.

Da minha parte, eu decidi o que o app deveria fazer e como ele deveria ficar, terminei os componentes que estavam no planejamento, testei o app no computador e no celular, preparei a publicação no GitHub Pages e publiquei o projeto.
