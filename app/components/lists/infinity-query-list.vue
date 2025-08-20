<template>

    <div class="space-y-4">
        <div class="space-y-4">
            <div v-for="page in data?.pages" :key="page.meta.current_page"
                class="grid grid-cols-1 lg:grid-cols-5 gap-4">
                <Card v-for="value in page.data" :key="value.id" :carnaval="value" />
            </div>
        </div>
        <div v-if="isPending && !isError">
            <QueryListSkeleton />
        </div>

        <button :disabled="isPending || isFetching" @click="() => fetchNextPage()" class="btn-primary w-full">
            <span v-if="isPending || isFetching">Loading...</span>
            <span v-else>Carregar mais</span>
        </button>
    </div>

</template>

<script setup lang="ts">
import { useInfiniteQuery } from '@tanstack/vue-query';
import type { CarnavalResponseProps } from '~/types/carnaval';
import QueryListSkeleton from '../skeleton/query-list-skeleton.vue';
import Card from '../ui/card.vue';

const apiBaseUrl = 'https://apis.codante.io/api/bloquinhos2025'


async function fetchCarnavalList(pageParam: unknown) {

    let url = `${apiBaseUrl}/agenda?page=${pageParam}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        await new Promise(resolve => setTimeout(resolve, 2000));
        /*  throw new Error('Simulando erro de rede') */
        return data as CarnavalResponseProps
    } catch (error) {
        console.error('Erro ao buscar a lista de blocos:', error);
        throw new Error('Erro ao buscar a lista de blocos');
    }
}


const { isPending, isError, data, isFetching, fetchNextPage } = useInfiniteQuery<CarnavalResponseProps>({
    queryKey: ['infinity-carnaval'],
    initialPageParam: 1,
    queryFn: ({ pageParam = 1 }) => fetchCarnavalList(pageParam),
    getNextPageParam: (lastPage, pages) => lastPage.meta.current_page + 1 < lastPage.meta.last_page ? lastPage.meta.current_page + 1 : undefined,
})

console.log(data.value?.pages[0]?.data)

</script>