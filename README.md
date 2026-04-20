# Painel do Cidadão

> Mini portal de transparência pública desenvolvido com React + Vite, aplicando boas práticas de componentização, gerenciamento de estado global e consumo de API externa.

---

## Sumário

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias e Conceitos Aplicados](#tecnologias-e-conceitos-aplicados)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Como Executar](#como-executar)
- [Detalhamento Técnico](#detalhamento-técnico)
  - [Context API e Tema](#context-api-e-tema)
  - [Consumo de API com Axios](#consumo-de-api-com-axios)
  - [Roteamento com React Router DOM](#roteamento-com-react-router-dom)
  - [Hooks Utilizados](#hooks-utilizados)
- [Decisões de Design](#decisões-de-design)

---

## Sobre o Projeto

O **Painel do Cidadão** é uma aplicação web do tipo SPA (Single Page Application) que simula um portal de transparência municipal. O objetivo é apresentar dados públicos — como projetos ativos, orçamentos e status de execução — de forma clara e acessível ao cidadão comum.

Os dados são consumidos em tempo real da API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com), que fornece dados fictícios estruturados como se fossem registros de projetos municipais.

---

## Funcionalidades

- **Página Inicial (Home):** painel com cards de resumo exibindo totais de projetos, orçamento, municípios cadastrados e tarefas pendentes
- **Listagem de Dados:** tabela detalhada com título, categoria, status e orçamento de cada projeto
- **Filtros e Busca:** campo de busca por texto e filtros por categoria e status, atualizando a listagem em tempo real
- **Configurações:** alternância entre tema claro e escuro, preferências de densidade e idioma, com persistência via `localStorage`

---

## Tecnologias e Conceitos Aplicados

| Tecnologia / Conceito | Finalidade                                             |
| --------------------- | ------------------------------------------------------ |
| React 18              | Biblioteca principal para construção da interface      |
| Vite                  | Ferramenta de build e servidor de desenvolvimento      |
| React Router DOM      | Navegação entre páginas sem recarregar a aplicação     |
| Axios                 | Requisições HTTP para consumo da API externa           |
| Context API           | Gerenciamento de estado global (tema da aplicação)     |
| CSS Modules           | Estilização isolada por componente, evitando conflitos |
| localStorage          | Persistência das preferências do usuário entre sessões |

---

## Estrutura de Pastas

```
painel-cidadao/
├── public/
├── src/
│   ├── context/
│   │   └── ThemeContext.jsx     # Contexto global de tema (claro/escuro)
│   ├── components/
│   │   ├── Navbar.jsx           # Barra de navegação com links ativos
│   │   └── Navbar.module.css
│   ├── pages/
│   │   ├── Home.jsx             # Painel com cards de resumo
│   │   ├── Home.module.css
│   │   ├── Dados.jsx            # Tabela de projetos com filtros
│   │   ├── Dados.module.css
│   │   ├── Configuracoes.jsx    # Preferências do usuário
│   │   └── Configuracoes.module.css
│   ├── App.jsx                  # Configuração de rotas e providers
│   ├── App.module.css
│   ├── main.jsx                 # Ponto de entrada da aplicação
│   └── index.css                # Variáveis CSS globais e reset
├── index.html
├── package.json
└── vite.config.js
```

---

## Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org) versão 18 ou superior instalado na máquina

### Passo a passo

```bash
# 1. Extraia o arquivo zip do projeto

# 2. Acesse a pasta do projeto pelo terminal
cd painel-cidadao

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Após executar o último comando, a aplicação estará disponível em `http://localhost:5173`.

### Gerar build de produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

---

## Detalhamento Técnico

### Context API e Tema

O estado global do tema é gerenciado pelo `ThemeContext`, localizado em `src/context/ThemeContext.jsx`. Ele disponibiliza para toda a aplicação o valor atual do tema e a função para alterá-lo, sem necessidade de passar props por vários níveis de componentes (o chamado _prop drilling_).

```jsx
// src/context/ThemeContext.jsx
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

O tema é aplicado via atributo `data-theme` no elemento `<html>`, e as cores são controladas por variáveis CSS declaradas em `index.css` — uma para o modo claro (`:root`) e outra para o modo escuro (`[data-theme="dark"]`). Isso permite que toda a troca de tema aconteça sem JavaScript adicional, apenas com CSS.

---

### Consumo de API com Axios

A aplicação utiliza o [Axios](https://axios-http.com) para realizar requisições HTTP. O Axios foi escolhido por oferecer uma API mais legível que o `fetch` nativo e por facilitar o tratamento de erros.

Na página `Home`, três requisições são feitas em paralelo usando `Promise.all`, otimizando o tempo de carregamento:

```jsx
// src/pages/Home.jsx
useEffect(() => {
  async function fetchData() {
    try {
      const [posts, users, todos] = await Promise.all([
        axios.get("https://jsonplaceholder.typicode.com/posts"),
        axios.get("https://jsonplaceholder.typicode.com/users"),
        axios.get("https://jsonplaceholder.typicode.com/todos"),
      ]);
      // processa e salva no estado...
    } catch (e) {
      setError("Não foi possível carregar os dados.");
    } finally {
      setLoading(false);
    }
  }
  fetchData();
}, []);
```

Os três estados do ciclo de vida da requisição são tratados explicitamente:

- **Carregando:** exibe um spinner animado enquanto aguarda a resposta
- **Sucesso:** renderiza os dados recebidos
- **Erro:** exibe uma mensagem amigável caso a requisição falhe

---

### Roteamento com React Router DOM

A navegação entre páginas é gerenciada pelo [React Router DOM](https://reactrouter.com). Por ser uma SPA, a página nunca é recarregada — o React Router intercepta as mudanças de URL e renderiza o componente correspondente.

```jsx
// src/App.jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/dados" element={<Dados />} />
    <Route path="/configuracoes" element={<Configuracoes />} />
  </Routes>
</BrowserRouter>
```

Na `Navbar`, o componente `NavLink` é utilizado no lugar do `<a>` convencional. Ele detecta automaticamente a rota ativa e aplica uma classe CSS diferenciada ao link correspondente, indicando visualmente em qual página o usuário está.

---

### Hooks Utilizados

**`useState`** — controla estados locais como o texto digitado na barra de busca, o filtro selecionado, os dados carregados da API e a mensagem de confirmação ao salvar preferências.

**`useEffect`** — dispara a chamada à API assim que o componente é montado em tela (array de dependências vazio `[]`), garantindo que a requisição ocorra apenas uma vez. Também é usado no `ThemeContext` para sincronizar o tema com o `localStorage` e com o atributo HTML sempre que o estado muda.

**`useContext`** — o hook customizado `useTheme()` encapsula o `useContext(ThemeContext)`, simplificando o consumo do contexto em qualquer componente da aplicação.

---

## Decisões de Design

A interface foi construída com foco em **minimalismo institucional**: paleta de cores sólidas e formais, tipografia legível e hierarquia visual clara.

- **Variáveis CSS globais** centralizam toda a paleta, tornando fácil a troca de tema e futuras alterações de estilo
- **CSS Modules** garantem que os estilos de cada componente sejam isolados, evitando sobreposição indesejada entre classes
- **Sem frameworks de UI** (como Material UI ou Ant Design): todos os componentes foram escritos do zero, demonstrando domínio sobre HTML, CSS e a lógica de componentes React
