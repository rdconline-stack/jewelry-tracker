<script setup lang="ts">
const prop = defineProps<{id?: number}>()
const entryCategories = useState<any[]>('entryCategories');
const entryCategoryMap = useState<any>('entryCategoryMap');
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
</script>
<template>
    <slot
	    :categories="entryCategories"
	    :entryMap="entryCategoryMap"
	    :title="titleComputed"
	    :icon="iconComputed"
	    :color="colorComputed"
        :isWeightNetUpdate="isWeightNetUpdateComputed"
    />
</template>

<style scoped>

</style>