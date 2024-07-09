<script setup lang="ts">
defineProps<{
	cut:number
	broken: number
	total: number
}>()
</script>

<template>
	<v-progress-linear
		bg-color="#92aed9"
		buffer-color="success"
		buffer-opacity="1"
		height="10"
		min="0"
		color="red-accent-4"
		:buffer-value="cut + broken"
		:max="total"
		:model-value="broken"
	></v-progress-linear>
</template>
<style scoped>

</style>