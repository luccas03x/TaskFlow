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

## 🧠 Como funciona

O app foi dividido em camadas, para cada parte ter uma responsabilidade só:

```
Página (Hoje, Próximas...)
  ↓  diz qual filtro usar
TaskPage → TaskList → TaskCard
  ↓  pede as ações (criar, editar, concluir, excluir)
TarefasContext  (estado compartilhado entre as páginas)
  ↓
tarefaService
  ├── navegador (localStorage)
  └── API REST com Axios (CrudCrud)
```

- As **páginas** só dizem quais tarefas mostrar. O cabeçalho, a busca, o carregamento, o erro e o estado vazio ficam num componente só, o `TaskPage`.
- O **TarefasContext** guarda a lista de tarefas e as ações. Assim, concluir uma tarefa em "Hoje" já atualiza "Concluídas", os indicadores e os números do menu.
- Ao concluir uma tarefa, a tela muda **na hora** e a mudança é enviada depois. Se a API falhar, a tarefa volta ao estado anterior e aparece um aviso.
- O **tarefaService** é o único lugar que sabe onde as tarefas estão. Os componentes chamam as mesmas funções (`listar`, `criar`, `atualizar` e `excluir`) nos dois modos.

### 💾 Onde as tarefas ficam salvas

| Modo | Como funciona | Quando usar |
|---|---|---|
| **Neste navegador** | As tarefas ficam no `localStorage`. Na primeira visita, o app cria algumas tarefas de exemplo. | É o padrão. Funciona sem conta e sem internet. |
| **API REST (CrudCrud)** | As tarefas vão para o [CrudCrud](https://crudcrud.com/) com `GET`, `POST`, `PUT` e `DELETE`, usando o Axios. | Para ver a comunicação com uma API de verdade. |

O endereço do CrudCrud é gratuito, mas **expira depois de um tempo**. Por isso, ele pode ser trocado pela tela de **Configurações**, que testa o endereço antes de salvar. Se ele expirar, o app mostra o erro com um botão para abrir as configurações, em vez de parar.

| Operação | Método | Recurso |
|---|---|---|
| Listar tarefas | `GET` | `/tarefas` |
| Criar tarefa | `POST` | `/tarefas` |
| Editar, concluir ou reabrir | `PUT` | `/tarefas/:id` |
| Excluir tarefa | `DELETE` | `/tarefas/:id` |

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

### Publicar no GitHub Pages

1. Gere a versão publicada na pasta `docs/`:
   ```bash
   npm run build:pages
   ```
2. No GitHub, vá em **Settings > Pages** e escolha publicar a partir da branch `main`, pasta `/docs`.

O app usa endereços com `#` (como `/#/proximas`), porque o GitHub Pages não sabe abrir direto uma página de um app React. Assim, dá para recarregar qualquer página sem cair num erro 404.

## 🔧 O que mudou na revisão

Estes eram os problemas da versão entregue e o que eu fiz com cada um:

- **O menu sumia no celular.** Em telas menores, o menu lateral ia para fora da tela e não havia nenhum botão para abri-lo, então não dava para trocar de página. Agora tem um botão no cabeçalho, um fundo escuro que fecha o menu e o menu fecha sozinho ao escolher uma página.
- **A busca não fazia nada.** O campo existia, mas não estava ligado a nenhum estado. Agora ele filtra a página aberta por título, descrição, projeto ou prioridade, ignorando acentos, e mostra quantos resultados encontrou.
- **O botão de editar não funcionava.** Agora ele abre o mesmo formulário de criação, já preenchido, e salva com `PUT`.
- **Tarefas atrasadas sumiam.** Uma tarefa pendente com prazo passado não aparecia em "Hoje" nem em "Próximas", só em "Todas". Agora ela aparece em "Hoje", marcada como atrasada.
- **O app parava quando o CrudCrud expirava.** O endereço ficava fixo no `.env`, e o arquivo `.env` estava no repositório. Agora o app funciona sem API, salvando no navegador, e o endereço pode ser trocado pela tela de Configurações. O `.env` saiu do repositório e entrou o `.env.example`.
- **Excluir era imediato.** Um clique errado apagava a tarefa. Agora aparece uma confirmação.
- **Os erros ficavam presos na tela.** A mensagem de erro de uma ação só sumia quando outra ação dava certo. Agora os avisos aparecem como toasts e somem sozinhos, e o erro de carregamento tem um botão para tentar de novo.
- **Prioridade em inglês e data sem formatação.** O card mostrava `high` e `2026-10-28`. Agora mostra "Alta", "Média" ou "Baixa" com cores, e o prazo como "Hoje", "Amanhã", "Ontem" ou "18 dez".
- **O modal não fechava pelo teclado.** Agora ele fecha com `Esc` ou clicando fora, trava a rolagem da página e coloca o foco no primeiro campo.
- **Componentes que ficaram só no planejamento.** O README original listava indicadores, lista de projetos, confirmação, configurações, estado vazio e avisos como "próximos passos". Todos foram feitos.
- **Código repetido.** As quatro páginas tinham o mesmo código, só com o filtro diferente. Juntei tudo no `TaskPage`.
- **Logo de outro site.** A logo era uma imagem carregada de um site externo. Fiz uma logo própria em SVG, que também virou o ícone da aba.
- **Sobras do modelo do Vite.** O projeto tinha arquivos do modelo inicial que não eram usados (`App.css`, `index.css`, imagens do React e do Vite) e tarefas de exemplo que nunca apareciam. A página também se chamava "taskflow" e estava marcada como inglês. Tirei as sobras, e as tarefas de exemplo passaram a ser usadas no modo navegador.
- **Erros no ESLint.** O `npm run lint` apontava dois erros. Agora passa sem nenhum.
- **Não dava para ver o app sem instalar nada.** Publiquei no GitHub Pages.

## 🤖 Uso de IA no desenvolvimento

A revisão deste projeto foi feita com a ajuda do Claude. Ele me ajudou a:

- revisar o código original e encontrar os problemas listados em [O que mudou na revisão](#-o-que-mudou-na-revisão);
- fazer a busca, a edição, o modo navegador e a tela de Configurações.

Da minha parte, eu decidi o que o app deveria fazer e como ele deveria ficar, terminei os componentes que estavam no planejamento, testei o app no computador e no celular, preparei a publicação no GitHub Pages e publiquei o projeto.
