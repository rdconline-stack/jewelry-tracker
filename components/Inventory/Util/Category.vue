<script setup lang="ts">
const prop = defineProps<{
	id: number
}>();
const mapCategory = useState<any>('categoryMapInventoryProduct');
const titleComputed = computed(()=> mapCategory.value[prop.id].title);
const colorComputed = computed(()=> mapCategory.value[prop.id].color);
</script>

<template>
	<slot :title="titleComputed" :color="colorComputed" />
</template>

<style scoped>

</style>