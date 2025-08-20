<template>
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div v-for="n in 10" :key="n" class="animate-pulse rounded-lg bg-transparent w-full">
            <div class="h-[140px] w-full bg-zinc-800 rounded-md "></div>
        </div>
    </div>
</template>
