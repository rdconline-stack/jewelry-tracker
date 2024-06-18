<script setup lang="ts">
export type StoneItem = {
	shape: string | null;
	stoneTypeId: number | null,
	length: number,
	weightCT: number,
	quantity: number,
	weightL: number;
}

const items = ref<StoneItem[]>([
	{
		shape: 'ROUND',
		stoneTypeId: 1,
		length: 1,
		weightCT: 0.3,
		quantity: 6,
		weightL: 45.6,
	}
]);
const add = (item: StoneItem) => {
	if (item) {
		items.value.push(item);
	}
}
const remove = (index: number) => {
	items.value.splice(index, 1);
}
</script>

<template>
	<slot :items="items" :add="add" :remove="remove"/>
</template>

<style scoped>

</style>