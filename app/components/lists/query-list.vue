<template>
    <div class="">
        <div class="space-y-4">
            <div class="space-y-2">
                <div class="flex items-center gap-4">
                    <input v-model="search" type="text" placeholder="Procure aqui"
                        class="bg-zinc-800 border border-zinc-700 rounded-md p-2 w-full">
                    <button @click="fetchFilterCarnavalList" :disabled="isPending || isFetching" class="btn-primary">
                        <Search :size="20" /> Buscar
                    </button>
                </div>
                <button v-if="props.searchQuery" class="text-sm border rounded-md px-2 py-1 cursor-pointer"
                    @click="clearSearch">Limpar
                    Busca</button>
            </div>

            <div>
                <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
                    <Card v-for="value in data?.data" :key="value.id" :carnaval="value" />
                </div>
                <div v-if="isPending && !isError">
                    <QueryListSkeleton />
                </div>

            </div>
            <div class="flex items-center gap-2" v-if="data?.meta?.links && data.meta.last_page != currentPage">
                <button :disabled="data.meta.current_page === 1" @click="goToPage(`page=${data.meta.current_page - 1}`)"
                    class="btn-pagination-navigation">
                    <ChevronLeft :size="20" />
                </button>
                <div v-for="value in pagination" :key="value.label">
                    <button v-if="value.url" :disabled="value.active" @click="goToPage(value.url)"
                        class="btn-pagination">
                        <span v-html="value.label"></span>
                    </button>
                    <span v-else v-html="value.label"></span>
                </div>
                <button :disabled="data.meta.last_page === data.meta.current_page"
                    @click="goToPage(`page=${data.meta.current_page + 1}`)" class="btn-pagination-navigation">
                    <ChevronRight :size="20" />
                </button>
            </div>

        </div>

        <p v-if="isError">
            Erro ao buscar dados
        </p>
        <p v-if="isFetching">
            Buscando dados...
        </p>
    </div>
</template>

<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query';
import { ChevronLeft, ChevronRight, Search } from 'lucide-vue-next';
import type { CarnavalResponseProps } from '~/types/carnaval';
import QueryListSkeleton from '../skeleton/query-list-skeleton.vue';
import Card from '../ui/card.vue';

interface TableProps {
    pageQuery: number
    searchQuery: string
}

const props = defineProps<TableProps>()

const apiBaseUrl = 'https://apis.codante.io/api/bloquinhos2025'
const route = useRoute()

const search = ref(route.query.search ? String(route.query.search) : '')
const currentPage = computed(() => props.pageQuery)
const currentSearch = computed(() => route.query.search ? String(route.query.search) : '')

async function fetchCarnavalList() {
    const queryParams = new URLSearchParams();
    if (currentSearch.value) queryParams.append("search", currentSearch.value.trim());
    if (currentPage.value) queryParams.append("page", String(currentPage.value));
    let url = `${apiBaseUrl}/agenda?${queryParams.toString()}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        /*   await new Promise(resolve => setTimeout(resolve, 2000));*/
        /*   throw new Error('Simulando erro de rede') */
        return data as CarnavalResponseProps
    } catch (error) {
        console.error('Erro ao buscar a lista de blocos:', error);
        throw error;
    }
}

function fetchFilterCarnavalList() {
    navigateTo({
        path: route.path,
        query: { ...route.query, search: search.value.trim() }
    })
}

const { isPending, isError, isFetching, data, } = useQuery({
    queryKey: ['query-carnaval', currentPage, currentSearch],
    queryFn: fetchCarnavalList,
    retry: (failureCount) => {
        console.log(failureCount, 'retry');
        return failureCount < 3;
    }
})

const pagination = computed(() => {
    const links = data.value?.meta.links || []
    return links.slice(1, -1)
})

function goToPage(url: string) {
    const match = url.match(/page=(\d+)/)
    if (match) {
        const page = Number(match[1])
        navigateTo({
            path: route.path,
            query: { ...route.query, page }
        })
    }
}

function clearSearch() {
    search.value = ''
    navigateTo({
        path: route.path,
        query: { ...route.query, search: undefined, page: 1 }
    })
}

</script>