# 🎭 TanStack Query com Nuxt 3 - Demonstração Carnaval

Este projeto demonstra o uso do **TanStack Query** (Vue Query) em uma aplicação Nuxt 3, implementando diferentes estratégias de gerenciamento de estado para operações de dados como consultas, consultas infinitas e mutações.

## 🚀 Tecnologias Utilizadas

- **Nuxt 3** - Framework Vue.js full-stack
- **TanStack Query (Vue Query) v5.85.3** - Biblioteca para gerenciamento de estado de servidor
- **TypeScript** - Linguagem de programação tipada
- **Tailwind CSS** - Framework CSS utilitário
- **Nuxt UI** - Biblioteca de componentes para Nuxt

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```

## ⚙️ Configuração do TanStack Query

### Plugin de Configuração (`app/plugins/tanstack.ts`)

```typescript
import { QueryClient, VueQueryPlugin } from "@tanstack/vue-query";

export default defineNuxtPlugin((nuxtApp) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: true, // Refaz consulta ao focar janela
        retry: 3, // 3 tentativas em caso de erro
        staleTime: 2 * 60 * 1000, // 2 minutos para dados "frescos"
        refetchOnMount: true, // Refaz consulta ao montar componente
        refetchOnReconnect: true, // Refaz consulta ao reconectar
        refetchInterval: 1000 * 30, // Refaz consulta a cada 30 segundos
      },
    },
  });

  nuxtApp.vueApp.use(VueQueryPlugin, {
    queryClient,
  });
});
```

## 🔍 Implementações do TanStack Query

### 1. **useQuery** - Consultas Básicas

**Arquivo:** `app/components/lists/query-list.vue`

**Características:**

- Busca dados com paginação
- Sistema de busca por termo
- Cache automático de resultados
- Revalidação inteligente

```typescript
const { isPending, isError, isFetching, data } = useQuery({
  queryKey: ["query-carnaval", currentPage, currentSearch],
  queryFn: fetchCarnavalList,
  retry: (failureCount) => failureCount < 3,
});
```

**Recursos Implementados:**

- ✅ Paginação com navegação
- ✅ Sistema de busca reativa
- ✅ Estados de loading e error
- ✅ Cache baseado em queryKey
- ✅ Retry automático

### 2. **useInfiniteQuery** - Scroll Infinito

**Arquivo:** `app/components/lists/infinity-query-list.vue`

**Características:**

- Carregamento incremental de dados
- Botão "Carregar mais"
- Otimização de performance
- Gerenciamento automático de páginas

```typescript
const { isPending, isError, data, isFetching, fetchNextPage } =
  useInfiniteQuery<CarnavalResponseProps>({
    queryKey: ["infinity-carnaval"],
    initialPageParam: 1,
    queryFn: ({ pageParam = 1 }) => fetchCarnavalList(pageParam),
    getNextPageParam: (lastPage) =>
      lastPage.meta.current_page + 1 < lastPage.meta.last_page
        ? lastPage.meta.current_page + 1
        : undefined,
  });
```

**Recursos Implementados:**

- ✅ Scroll infinito com paginação
- ✅ Controle de página seguinte
- ✅ Acumulação de dados em páginas
- ✅ Performance otimizada

### 3. **useMutation** - Operações de Escrita

**Arquivo:** `app/components/lists/mutation.vue`

**Características:**

- Operações de criação/edição/exclusão
- Invalidação de cache automática
- Estados de loading para operações
- Tratamento de erros

```typescript
const { isPending, isError, error, isSuccess, mutate } = useMutation({
  mutationFn: addTodoEndpoint,
  onSuccess: (data) => {
    todos.value.push(data);
    todoName.value = "";
    queryClient.invalidateQueries({ queryKey: ["todos"] });
  },
  onError: (error) => {
    console.error("Erro ao adicionar:", error);
  },
});
```

**Recursos Implementados:**

- ✅ Adição de novos itens
- ✅ Invalidação automática de cache
- ✅ Estados de sucesso/erro
- ✅ Feedback visual para usuário

## 📊 Estrutura de Dados

### Interface Carnaval

```typescript
export interface CarnavalProps {
  id: number;
  title: string;
  description: string;
  date_time: string;
  address: string;
  complete_address: string;
  city: string;
  neighborhood: string;
  price: string;
  event_url: string;
}

export interface CarnavalResponseProps {
  data: CarnavalProps[];
  meta: {
    current_page: number;
    last_page: number;
    total: number;
    // ... outros campos de paginação
  };
}
```

## 🎯 Vantagens do TanStack Query

### 1. **Cache Inteligente**

- Evita requisições desnecessárias
- Dados sincronizados entre componentes
- Invalidação automática

### 2. **Estados de Loading**

- `isPending`: Carregamento inicial
- `isFetching`: Revalidação em background
- `isError`: Estados de erro

### 3. **Otimizações**

- Deduplicação de requests
- Retry automático
- Background refetch
- Stale-while-revalidate

### 4. **Developer Experience**

- DevTools integradas
- TypeScript support completo
- API intuitiva

## 🔧 Casos de Uso

| Hook               | Caso de Uso               | Exemplo no Projeto           |
| ------------------ | ------------------------- | ---------------------------- |
| `useQuery`         | Buscar dados read-only    | Lista de eventos de carnaval |
| `useInfiniteQuery` | Paginação/Scroll infinito | Carregamento incremental     |
| `useMutation`      | Operações de escrita      | Adicionar/editar/excluir     |

## 📝 Boas Práticas Implementadas

1. **Query Keys Estruturadas**: `['query-carnaval', page, search]`
2. **Error Handling**: Tratamento adequado de erros
3. **Loading States**: Feedback visual consistente
4. **Cache Invalidation**: Estratégias de invalidação
5. **TypeScript**: Tipagem completa das interfaces
6. **Separation of Concerns**: Lógica separada em hooks

## 🌐 API Utilizada

**Base URL:** `https://apis.codante.io/api/bloquinhos2025`

**Endpoints:**

- `GET /agenda` - Lista eventos de carnaval
- Suporte a paginação: `?page=1`
- Suporte a busca: `?search=termo`

## 🎨 Interface

- **Design responsivo** com Tailwind CSS
- **Componentes reutilizáveis**: Card, Skeleton, etc.
- **Estados visuais** para loading, erro e sucesso
- **Navegação intuitiva** com paginação

## 📚 Recursos Adicionais

- **Skeleton Loading**: Componentes de loading
- **Search System**: Busca reativa
- **Pagination**: Navegação entre páginas
- **Error Boundaries**: Tratamento de erros
- **TypeScript**: Tipagem completa

---

Este projeto serve como uma demonstração completa das capacidades do TanStack Query em aplicações Vue.js/Nuxt 3, mostrando padrões modernos de gerenciamento de estado para aplicações web.
