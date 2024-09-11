<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any;
}>()
const weightCtPerQty = defineModel<number>('carat')
const weightLPerQty = defineModel<number>('li')
const sizeCharts = useState<any[]>('sizeChart');
const status = ref<'default' | 'found' | 'dissolve'>('default')
const found = ref<any>()
const filteredByShape = computed<any[]>((): any[] => {
	if (prop.item.shape) {
		return sizeCharts.value.filter((item: any) => item.shapeName === prop.item.shape)
	}
	return sizeCharts.value;
});
const filteredByStoneType = computed<any[]>((): any[] => {
	if (prop.item.stoneTypeId) {
		return filteredByShape.value.filter((item: any) => item.typeId === prop.item.stoneTypeId)
	}
	return filteredByShape.value;
})
const filterAfterLength = computed<any[]>((): any[] => {
	let found: any;
	if (prop.item.length) {
		found = filteredByStoneType.value.filter((item: any) => item.length == prop.item.length)
		return found[0]
	}
	return filteredByStoneType.value;
});

</script>

<template>
	{{ filterAfterLength }}
</template>

<style scoped>

</style>