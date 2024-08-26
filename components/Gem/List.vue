<script
	setup
	lang="ts"
>
import type {GemItem} from "~/types/gem";

const emit = defineEmits<{
	(e: 'selected', item: GemItem[]): void;
}>()
const gems = ref<GemItem[]>([]);
const add = (item: any) => {
	gems.value.push({...item});
	emit('selected', gems.value);
}
const remove = (index: number) => {
	gems.value.splice(index, 1);
	emit('selected', gems.value);
}
const clear = () => {
	gems.value = [];
	emit('selected', gems.value);
}
const total = computed(() => {
	let weight: number = 0;
	let quantity: number = 0;
	gems.value.forEach((e: GemItem) => {
		weight += parseFloat(String(e.weightCT))
		quantity += parseFloat(String(e.quantity))
	})
	return {weight, quantity};
});
defineExpose({
	clear
})
</script>

<template>
	<slot
		:gems="gems"
		:add="add"
		:remove="remove"
		:total="total"
	/>
</template>

<style scoped>

</style>