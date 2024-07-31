<script setup lang="ts">
const prop = defineProps<{
	id: number
}>();
const mapType = useState<any>('typeMapInventoryProduct');
const titleComputed = computed(()=> mapType.value[prop.id].title);
const colorComputed = computed(()=> mapType.value[prop.id].color);
</script>

<template>
	<slot :title="titleComputed" :color="colorComputed" />
</template>

<style scoped>

</style>