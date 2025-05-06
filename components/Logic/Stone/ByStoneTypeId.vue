<script
	setup
	lang="ts"
>
type StoneType = {
	id: number,
	name: string
}
const prop = defineProps<{
	id: number;
}>();
const stoneTypes = useState<any[]>('stoneTypes', () => {
	return []
});
const stone = computed<StoneType>(() => {
	if (stoneTypes.value && stoneTypes.value.length > 0) {
		return stoneTypes.value.find((st: any) => st.id == prop.id);
	}
	return {}
});

</script>

<template>
	<slot :stone="stone"></slot>
</template>

<style scoped>

</style>