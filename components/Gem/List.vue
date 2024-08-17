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
</script>

<template>
	<slot
		:gems="gems"
		:add="add"
		:remove="remove"
	/>
</template>

<style scoped>

</style>