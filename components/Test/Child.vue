<script setup lang="ts">
const todos = ref([
	{id: 0, title: 'Create New Video', done: false,},
	{id: 1, title: 'Finish Work', done: false,},
	{id: 3, title: 'Watch Youtube', done: false,},
]);
const toggleTodo = (id: number) => {
	const todo = todos.value.find((v) => v.id === id);
	if (todo){
		todo.done = !todo.done;
	}
}
const addTodo = (todo: { id: number, title: string, done: boolean }) => {
	todos.value.push(todo);
}
const removeTodoLastIndex = () => {
	todos.value.pop()
}
const removeFirstIndex = () => {
	todos.value.shift();
}
</script>

<template>
	<div class="d-flex flex-row ga-2 pa-2">
		<slot :toggleTodo="toggleTodo" :addTodo="addTodo" :todos="todos" :removeLastIndex="removeTodoLastIndex" :removeFirstIndex="removeFirstIndex"></slot>
		<v-card
			width="200"
			height="100"
			v-for="todo in todos"
			:key="todo.title"
			border
			v-memo
			@click="toggleTodo(todo.id)"
			:color="todo.done ? 'green' : ''"
		>
			{{ todo.title }}
		</v-card>
	</div>


</template>

<style scoped>

</style>