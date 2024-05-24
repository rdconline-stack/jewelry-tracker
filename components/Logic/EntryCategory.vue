<script setup lang="ts">
const prop = defineProps<{id: number}>()
const entryCategories = useState<any[]>('entryCategories');
const entryCategoryMap = useState<any>('entryCategoryMap');
const mapComputed = computed(() => {
	const map: any ={};
	if (entryCategories.value && entryCategories.value.length > 0) {
		entryCategories.value.forEach(entry => map[entry.id] = entry)
	}
	return map;
})
const titleComputed = computed(() => {
	if (entryCategories.value) {
		return entryCategoryMap.value[prop.id].title;
	}
	return '';
});
const iconComputed = computed(() => {
	if (entryCategories.value) {
		return entryCategoryMap.value[prop.id].icon;
	}
	return '';
})
const colorComputed = computed(() => {
	if (entryCategories.value) {
		return entryCategoryMap.value[prop.id].color;
	}
	return '';
})
</script>
<template>
    <slot
	    :categories="entryCategories"
	    :entryMap="mapComputed"
	    :title="titleComputed"
	    :icon="iconComputed"
	    :color="colorComputed"
    />
</template>

<style scoped>

</style>