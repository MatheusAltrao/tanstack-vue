<template>
    <div class="bg-zinc-800 p-4 rounded-lg shadow-md space-y-2">
        <h2 class="text-lg font-semibold line-clamp-1">{{ props.carnaval.title }}</h2>
        <p class="text-zinc-400 line-clamp-3">{{ props.carnaval.description }}</p>
    </div>
</template>

<script setup lang="ts">
import type { CarnavalProps } from '~/types/carnaval';


interface CardProps {
    carnaval: CarnavalProps
}

const props = defineProps<CardProps>()

</script>