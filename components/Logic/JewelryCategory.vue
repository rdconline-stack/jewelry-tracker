<script
	setup
	lang="ts"
>
const categoryMap = useState<any>('jewelryCategoryMap');
const props = defineProps<{ id: number | string | null }>();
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
</script >
<template >
	<slot
		:title="title"
		:code="code"
		:description="description"
	/>
</template >

<style scoped>

</style >