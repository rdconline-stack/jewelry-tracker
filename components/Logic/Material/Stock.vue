<script
	setup
	lang="ts"
>
const prop = defineProps<{
	materialId?: number
}>();
const map = useState<any>('materialInventoryMap');
</script>

<template>
	<div v-if="prop.materialId">{{ map[prop.materialId] }}</div>
</template>

<style scoped>

</style>