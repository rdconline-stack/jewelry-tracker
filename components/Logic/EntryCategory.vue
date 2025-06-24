<script
	setup
	lang="ts"
>
const prop = withDefaults(
	defineProps<{
		id?: number,
		isFast?: boolean
	}>(), {isFast: false}
)
const entryCategories = useState<any[]>('entryCategories', () => {
	return []
});
const categoriesComputed = computed(() => {
	if (!prop.isFast) {
		return entryCategories.value
	}
	return entryCategories.value?.filter(c => c.isAudit === false && c.stage !== 'SETTING')
})
const entryCategoryMap = useState<any>('entryCategoryMap', () => {
	return {}
});

const entryObj = computed(() => {
	return entryCategories.value.find((item: any) => item.id === prop.id) || {}
})
const titleComputed = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.title;
	}
	return '';
});
const iconComputed = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.icon;
	}
	return '';
})
const colorComputed = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.color;
	}
	return '';
})
const isWeightShellUpdateComputed = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.isWeightShellUpdate;
	}
	return false;
})
const isPhotoRequired = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.isPhotoRequired;
	}
	return false;
})
const isPrint = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.isPrint;
	}
	return false;
})
const strictReturnWeight = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.strictReturnWeight;
	}
	return false;
})
</script>
<template>
	<slot
		:categories="categoriesComputed"
		:entryMap="entryCategoryMap"
		:entry="entryObj"
		:title="titleComputed"
		:icon="iconComputed"
		:color="colorComputed"
		:isWeightShellUpdate="isWeightShellUpdateComputed"
		:isPhotoRequired="isPhotoRequired"
		:isPrint="isPrint"
		:strictReturnWeight="strictReturnWeight"
	/>
</template>

<style scoped>

</style>