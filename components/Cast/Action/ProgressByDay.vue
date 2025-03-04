<script
	setup
	lang="ts"
>
const prop = defineProps<{
	value: number,
	main: number
}>()
const modelValue = computed(() => prop.value / prop.main * 100)
</script>

<template>
	<v-progress-circular
		size="80"
		width="10"
		:color="colorPercent(modelValue)"
		:rotate="360"
		:model-value="modelValue"
	>
		<template #default>
			<strong>{{ formatNumber(modelValue, 'standard', 0) }} %</strong>
		</template>
	</v-progress-circular>
</template>

<style scoped>

</style>