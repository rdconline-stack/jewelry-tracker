<script setup lang="ts">
import {statuesWax} from "~/types/utilities-filter";

defineProps<{
	value: string;
}>()
const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
})
</script>

<template>
	<div
		:class="`text-${statusMap[value].color}`"
	>
		<div>{{ statusMap[value].title }}</div>
		<v-icon :icon="statusMap[value].icon"></v-icon>
	</div>
</template>

<style scoped>

</style>