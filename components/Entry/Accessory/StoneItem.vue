<script setup lang="ts">

export type StoneItem = {
    stoneId: number | null,
	shape: string | null;
	stoneTypeId: number | null,
	length: number,
	width?: number | null,
	weightCT: number,
	quantity: number,
	weightL: number;
	isWidthEqual?: boolean
}

const items = ref<StoneItem[]>([]);
const add = (item: StoneItem) => {
	if (item) {
		items.value.push({...item});
	}
}
const remove = (index: number) => {
	items.value.splice(index, 1);
}


</script>

<template>
	<slot
		:items="items"
		:add="add"
		:remove="remove"
	/>
</template>

<style scoped>

</style>