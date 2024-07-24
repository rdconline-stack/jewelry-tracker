<script setup lang="ts">
const prop = defineProps<{id?: number}>()
const {data:entryCategories} = await useAsyncData(
    'entryCategories',
    async () => (await useEntryCategory().list()).value
);
const {data:entryCategoryMap} = await useAsyncData(
    'entryCategoryMap',
    async () => (await useEntryCategory().map()).value
);
//useState<any>('entryCategoryMap');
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
const isWeightNetUpdateComputed = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.isWeightNetUpdate;
	}
	return false;
})
const isPhotoRequired = computed(() => {
	if (entryCategoryMap.value && prop.id) {
		return entryCategoryMap.value[prop.id]?.isPhotoRequired;
	}
	return false;
})
</script>
<template>
    <slot
	    :categories="entryCategories"
	    :entryMap="entryCategoryMap"
	    :title="titleComputed"
	    :icon="iconComputed"
	    :color="colorComputed"
        :isWeightNetUpdate="isWeightNetUpdateComputed"
        :isPhotoRequired="isPhotoRequired"
    />
</template>

<style scoped>

</style>