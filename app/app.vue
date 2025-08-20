<template>
    <div class="min-h-screen bg-zinc-950 text-white pt-[10vh] p-8  ">
        <div v-if="project === 'query'" class=" w-full max-w-[1400px] mx-auto bg-zinc-900 p-4 rounded-lg">
            <QueryList :pageQuery="page" :searchQuery="search" />
        </div>

        <div v-if="project === 'infinity'" class="w-full max-w-[1400px] mx-auto bg-zinc-900 p-4 rounded-lg">
            <InfinityQueryList />
        </div>

        <div v-if="project === 'mutation'" class="w-full max-w-[1400px] mx-auto bg-zinc-900 p-4 rounded-lg">
            <Mutation />
        </div>
    </div>
</template>

<script setup lang="ts">
import InfinityQueryList from './components/lists/infinity-query-list.vue';
import Mutation from './components/lists/mutation.vue';
import QueryList from './components/lists/query-list.vue';


const route = useRoute()
const page = computed(() => route.query.page ? Number(route.query.page) : 1)
const search = computed(() => route.query.search ? String(route.query.search) : '')

type ListType = 'query' | 'infinity' | 'mutation';

const project = ref<ListType>('query')

</script>
