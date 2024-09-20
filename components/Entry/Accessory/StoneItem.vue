<script
	setup
	lang="ts"
>

export type StoneItem = {
	stoneId: number | null,
	shape: string | null;
	stoneTypeId: number | null,
	length: number | null,
	width?: number | null,
	weightCT: number | null,
	quantity: number | null,
	weightL: number | null;
	stoneStatus: string | null;
	photoUrl: string | null;
	note: string | null;
	isWidthEqual?: boolean | null;
}

const items = ref<StoneItem[]>([]);
const add = (item: StoneItem) => {
	items.value.push({...item});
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