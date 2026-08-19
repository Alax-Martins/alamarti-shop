# 🛍️ Alamarti Shopping

Aplicação de e-commerce desenvolvida com React e TypeScript, com foco em consumo de API REST, gerenciamento de estado, filtros, navegação entre páginas, favoritos persistentes e arquitetura baseada em componentes reutilizáveis.

O projeto foi desenvolvido como parte da minha jornada de estudos em Front-end, aplicando conceitos e práticas utilizadas no desenvolvimento moderno de aplicações React.

---

## 🚀 Demonstração

🔗 **Live Demo:** em breve

🔗 **GitHub:** em breve

---

## 📸 Preview

> Adicionar posteriormente uma captura de tela da aplicação ou GIF demonstrando a navegação.

---

# 📋 Sobre o projeto

O **Alamarti Shopping** é uma aplicação de e-commerce construída para simular a experiência de navegação de uma loja virtual.

O usuário pode:

- visualizar produtos;
- pesquisar produtos;
- filtrar por categoria;
- ordenar produtos por preço;
- visualizar detalhes de um produto;
- adicionar produtos aos favoritos;
- remover produtos dos favoritos;
- manter favoritos persistidos no navegador;
- navegar entre diferentes páginas;
- utilizar a aplicação em diferentes tamanhos de tela.

Além da interface, o projeto foi estruturado buscando aplicar conceitos de organização de código, separação de responsabilidades e reutilização de componentes.

---

# 🎯 Objetivos do projeto

Este projeto teve como principais objetivos praticar:

- React moderno;
- TypeScript;
- React Hooks;
- React Router;
- TanStack React Query;
- Zustand;
- consumo de APIs REST;
- Axios;
- Tailwind CSS;
- Lazy Loading;
- Code Splitting;
- componentização;
- gerenciamento de estado;
- memoização com `useMemo`;
- tratamento de loading e erros;
- responsividade;
- arquitetura de pastas;
- boas práticas de desenvolvimento Front-end.

---

# ✨ Funcionalidades

## 🛍️ Produtos

- Listagem de produtos através de API REST;
- Cards reutilizáveis;
- Imagens dos produtos;
- Nome;
- Categoria;
- Preço.

## 🔎 Busca

O usuário pode pesquisar produtos através do nome.

A busca é realizada utilizando o estado local do React e uma lista derivada através de `useMemo`.

## 🏷️ Filtro por categoria

Os produtos podem ser filtrados de acordo com sua categoria.

As categorias são obtidas dinamicamente a partir dos produtos recebidos pela API.

## 💰 Ordenação

Os produtos podem ser ordenados por preço:

- menor preço;
- maior preço.

## ❤️ Wishlist

O usuário pode adicionar produtos aos favoritos.

A Wishlist utiliza Zustand para gerenciamento do estado global e persistência no `localStorage`.

Dessa forma, os favoritos continuam disponíveis mesmo após atualizar a página.

## 📄 Detalhes do produto

Cada produto possui uma página específica acessível através da rota:

```text
/products/:id
```

A página utiliza React Router para obter o ID do produto e TanStack Query para buscar os dados correspondentes.

## 🧭 Navegação

A aplicação utiliza React Router para navegação entre:

```text
/
```

```text
/products/:id
```

```text
/wishlist
```

O cabeçalho também possui navegação para a Home através do logo da aplicação.

## ⚡ Lazy Loading

As páginas principais utilizam `React.lazy()` para carregamento sob demanda.

Isso permite dividir o código da aplicação em diferentes chunks e evitar o carregamento de todas as páginas inicialmente.

---

# 🏗️ Arquitetura

A aplicação utiliza uma arquitetura baseada em responsabilidades.

```text
src/
│
├── components/
│   ├── layout/
│   │   └── Header.tsx
│   │
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   ├── ProductInfo.tsx
│   │   └── ProductPrice.tsx
│   │
│   └── ui/
│       ├── BackButton.tsx
│       ├── Breadcrumb.tsx
│       ├── EmptyState.tsx
│       ├── PageLoader.tsx
│       ├── ProductCardSkeleton.tsx
│       └── ProductDetailsSkeleton.tsx
│
├── hooks/
│   ├── useProduct.ts
│   └── useProducts.ts
│
├── pages/
│   ├── Home/
│   │   └── Home.tsx
│   │
│   ├── ProductDetails/
│   │   └── ProductDetails.tsx
│   │
│   └── Wishlist/
│       └── Wishlist.tsx
│
├── routes/
│   └── AppRoutes.tsx
│
├── services/
│   ├── api.ts
│   └── productService.ts
│
├── store/
│   └── useWishlistStore.ts
│
├── types/
│   └── product.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

# 🧩 Responsabilidade das principais pastas

## `components/`

Contém componentes reutilizáveis da interface.

Exemplos:

```text
ProductCard
Header
BackButton
Breadcrumb
```

---

## `pages/`

Contém as páginas principais da aplicação.

```text
Home
ProductDetails
Wishlist
```

Uma página pode combinar diversos componentes menores.

---

## `hooks/`

Contém Hooks personalizados.

Exemplo:

```text
useProducts
```

é responsável por encapsular a lógica de consulta dos produtos.

---

## `services/`

Responsável pela comunicação com APIs.

A camada de serviço evita colocar requisições HTTP diretamente dentro dos componentes de interface.

---

## `store/`

Responsável pelo estado global da aplicação.

Neste projeto, Zustand é utilizado para controlar a Wishlist.

---

## `types/`

Centraliza os tipos TypeScript utilizados pela aplicação.

Exemplo:

```typescript
Product
```

---

## `routes/`

Centraliza a configuração das rotas da aplicação.

Também contém a estratégia de Lazy Loading das páginas.

---

# 🔄 Fluxo de dados

A aplicação segue aproximadamente este fluxo:

```text
Home
 │
 ▼
useProducts()
 │
 ▼
TanStack Query
 │
 ▼
productService
 │
 ▼
Axios
 │
 ▼
API REST
 │
 ▼
Produtos
 │
 ▼
React
 │
 ▼
ProductCard
```

---

# ⚛️ TanStack React Query

O projeto utiliza TanStack React Query para gerenciamento das requisições assíncronas.

Exemplo conceitual:

```typescript
useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
});
```

A biblioteca é responsável por recursos como:

- cache;
- loading;
- tratamento de erro;
- refetch;
- sincronização dos dados;
- gerenciamento do estado assíncrono.

---

# 🧠 Zustand

Zustand é utilizado para controlar o estado global da Wishlist.

Fluxo:

```text
ProductCard
     │
     ▼
useWishlistStore
     │
     ▼
Estado global
     │
     ▼
Wishlist
```

A persistência utiliza `localStorage`.

---

# 🚦 React Router

A aplicação utiliza React Router para gerenciamento das rotas.

| Rota | Página |
|---|---|
| `/` | Home |
| `/products/:id` | Detalhes do produto |
| `/wishlist` | Favoritos |

---

# ⚡ Performance

Algumas estratégias de otimização utilizadas:

### `useMemo`

Utilizado para calcular:

- categorias;
- produtos filtrados;
- produtos ordenados.

### Lazy Loading

As páginas são carregadas sob demanda:

```typescript
const Home = lazy(
    () => import("../pages/Home/Home")
);
```

### Code Splitting

O Vite divide o código em diferentes chunks durante o build de produção.

### Imutabilidade

Antes de ordenar os produtos, é criada uma cópia:

```typescript
const result = [...products];
```

Isso evita alterar diretamente o array original.

---

# 🎨 Interface

A interface foi construída utilizando:

- Tailwind CSS;
- Lucide React;
- CSS responsivo;
- componentes reutilizáveis.

O layout foi desenvolvido considerando:

- desktop;
- tablet;
- mobile.

---

# 🛠️ Tecnologias utilizadas

## Front-end

- React
- TypeScript
- Vite
- Tailwind CSS

## Estado e dados

- TanStack React Query
- Zustand

## Navegação

- React Router DOM

## HTTP

- Axios
- API REST

## UI

- Lucide React

## Ferramentas

- npm
- Git
- GitHub
- Vercel

---

# 📦 Instalação

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta:

```bash
cd product-dashboard
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

A aplicação estará disponível no endereço informado pelo Vite no terminal.

---

# 🏗️ Build de produção

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar localmente a versão gerada:

```bash
npm run preview
```

---

# 🧪 Verificação do projeto

Antes de realizar o deploy, o projeto deve passar pelo processo de build:

```bash
npm run build
```

Esse processo verifica o TypeScript e gera os arquivos otimizados pelo Vite.

---

# 📚 Principais conceitos praticados

Durante o desenvolvimento foram aplicados conceitos como:

- Componentização;
- Props;
- Hooks;
- `useState`;
- `useMemo`;
- Hooks personalizados;
- TypeScript;
- Interfaces;
- Tipagem de funções;
- Generics;
- Imutabilidade;
- Estado local;
- Estado global;
- Estado assíncrono;
- React Query;
- Zustand;
- React Router;
- Lazy Loading;
- Code Splitting;
- API REST;
- Axios;
- Tratamento de erros;
- Loading states;
- Skeleton loading;
- Responsividade;
- Tailwind CSS;
- Separação de responsabilidades.

---

# 🧠 Aprendizados

Um dos principais aprendizados deste projeto foi entender que uma aplicação React não deve concentrar toda sua lógica dentro dos componentes de página.

Durante o desenvolvimento, a aplicação foi sendo organizada em diferentes responsabilidades:

```text
Interface
   ↓
Components

Lógica de dados
   ↓
Hooks

Comunicação HTTP
   ↓
Services

Estado global
   ↓
Zustand

Navegação
   ↓
React Router

Tipos
   ↓
TypeScript
```

Essa organização tornou o código mais previsível, reutilizável e fácil de manter.

---

# 🔮 Próximos passos

Possíveis evoluções futuras:

- autenticação de usuários;
- checkout;
- carrinho de compras;
- integração com backend próprio;
- testes automatizados;
- paginação;
- filtros avançados;
- tratamento de autenticação;
- integração com banco de dados;
- criação de API própria com Node.js e Express.

---

# 👨‍💻 Autor

**Alax Martins**

Desenvolvedor Front-end em formação, com foco em React, TypeScript e desenvolvimento de aplicações web modernas.

---

⭐ Se este projeto foi útil ou interessante, considere deixar uma estrela no repositório.