<script setup lang="ts">
const prop = defineProps<{id?: number}>();
const map = useState<any>('materialCategoryMap');
const obj = computed(() => {
    const id = prop?.id || -1;
    if(map && map.value) {
        return (map?.value[id] || {});
    }
    return {};
});
const categoryName = computed(() => {
	return obj.value.title || '';
});
</script>
<template>
    <slot
	    :title="categoryName"
    />
</template>

<style scoped>

</style>