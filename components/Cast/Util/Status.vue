<script
	setup
	lang="ts"
>
import {statuesWax} from "~/types/utilities-filter";

withDefaults(defineProps<{
	value: string;
	minWidth?: number | string;
	minHeight?: number | string;
	variant?: 'text' | 'outlined' | 'tonal' | 'elevated' | 'flat';
}>(), {
	variant: 'text',
	minWidth: 120,
	minHeight: 70,
})
const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
})
</script>

<template>
	<v-card
		:variant
		rounded
		:minWidth
		:minHeight
		:color="statusMap[value].color"
		class="d-flex flex-column justify-center align-center ga-1"
	>
		<pre class="font-weight-bold">{{ statusMap[value].title }}</pre>
		<v-icon
			size="27"
			:icon="statusMap[value].icon"
		></v-icon>
	</v-card>
</template>

<style scoped>

</style>