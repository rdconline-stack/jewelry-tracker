<script
	setup
	lang="ts"
>
const props = defineProps<{ id: number | string | null }>();
const categoryMap = useState<any>('jewelryCategoryMap');
const title = computed(() => {
	if (categoryMap.value && props.id) {
		return categoryMap.value[props.id]?.title;
	}
	return '';
});
const description = computed(() => {
	if (categoryMap.value && props.id) {
		return categoryMap.value[props.id]?.description;
	}
	return '';
});
const code = computed(() => {
	if (categoryMap.value && props.id) {
		return categoryMap.value[props.id]?.code;
	}
	return '';
});
const strictAssemblyPhoto = computed(() => {
	if (categoryMap.value && props.id) {
		return categoryMap.value[props.id]?.isStrictAssemblyPhoto;
	}
	return '';
});
</script>
<template>
	<slot
		:title="title"
		:code="code"
		:description="description"
		:strictAssemblyPhoto="strictAssemblyPhoto"
	/>
</template>

<style scoped>

</style>