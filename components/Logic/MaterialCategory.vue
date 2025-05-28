<script
	setup
	lang="ts"
>
const prop = defineProps<{ id?: number }>();
const materials = useState<any[]>('materialCategory', () => {
	return []
});
const materialById = computed(() => {
	if (prop.id) {
		return materials.value.find((item: any) => item.id == prop.id) || {};
	}
});
</script>
<template>
	<slot
		:material="materialById"
		:categories="materials"
	/>
</template>

<style scoped>

</style>