<script setup lang="ts">
import {useSum} from "@vueuse/math";

export type StoneItem = {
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
const total = (fieldName: string) => useSum(items.value.map((element: any) => element[fieldName])).value;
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
		:totalCT="total('weightCT')"
		:totalL="total('weightL')"
		:totalQuantity="total('quantity')"
	/>
</template>

<style scoped>

</style>