<template>
    <div class="space-y-4">
        <form @submit.prevent="handleAddTodo" class="flex items-center gap-4">
            <input v-model="todoName" type="text" placeholder="Adicionar Tarefa" :disabled="isPending" />
            <button class="btn-primary" type="submit" :disabled="isPending || !todoName.trim()">
                <Plus v-if="!isPending" :size="20" />
                <span v-if="isPending">Carregando...</span>
                <span v-else>Adicionar</span>
            </button>
        </form>

        <div v-if="isError" class="text-red-500">
            Erro: {{ error?.message }}
        </div>

        <div v-if="isSuccess" class="text-green-500">
            Tarefa adicionada com sucesso!
        </div>

        <ul>
            <li v-for="todo in todosQuery" :key="todo.id">{{ todo.title }}</li>
        </ul>

        <span v-if="isFetching">Atualizando a lista ...</span>

    </div>
</template>

<script setup lang="ts">
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { Plus } from 'lucide-vue-next';

interface Todo {
    id: string;
    title: string;
}

const todos = ref<Todo[]>([])
const todoName = ref('')

const queryClient = useQueryClient()

const { data: todosQuery, isFetching } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return todos.value;
    },
    initialData: todos.value
})

const { isPending, isError, error, isSuccess, mutate } = useMutation({
    mutationFn: addTodoEndpoint,
    onSuccess: (data) => {
        todos.value.push(data)
        todoName.value = ''
        queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
    onError: (error) => {
        console.error('Erro ao adicionar:', error)
    }
})

async function addTodoEndpoint(newTodo: Omit<Todo, 'id'>) {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const todoResponse: Todo = {
        id: new Date().toISOString(),
        title: newTodo.title
    }

    return todoResponse;
}

function handleAddTodo() {
    if (!todoName.value.trim()) return;
    mutate({ title: todoName.value })
}

</script>