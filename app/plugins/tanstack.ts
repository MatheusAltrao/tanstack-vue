import { QueryClient, VueQueryPlugin } from "@tanstack/vue-query";

export default defineNuxtPlugin((nuxtApp) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: true, // Refaz a consulta ao focar a janela
        retry: 3, // Tenta novamente 1 vez em caso de erro
        staleTime: 2 * 60 * 1000, // Tempo em ms para considerar os dados "frescos"
        refetchOnMount: true, // Refaz a consulta ao montar o componente
        refetchOnReconnect: true, // Refaz a consulta ao reconectar à internet
        refetchInterval: 1000 * 30, // Refaz a consulta a cada 30 segundos
      },
    },
  });

  nuxtApp.vueApp.use(VueQueryPlugin, {
    queryClient,
  });

  return {
    provide: {
      queryClient,
    },
  };
});
