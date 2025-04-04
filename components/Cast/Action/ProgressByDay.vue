<script
	setup
	lang="ts"
>
const prop = defineProps<{
	value: number,
	main: number,
}>();
const emit = defineEmits<{
	(e: 'click:selected'): void;
}>()
const modelValue = computed(() => prop.value / prop.main * 100);

</script>

<template>
	<v-progress-circular
		@click="emit('click:selected')"
		size="80"
		width="10"
		:color="colorPercent(modelValue)"
		:rotate="360"
		:model-value="modelValue"
	>
		<template #default>
			<strong v-if="modelValue < 100">{{ formatNumber(modelValue, 'standard', 0) }} %</strong>
			<strong v-else>
				<v-icon icon="mdi-checkbox-marked-circle-auto-outline"/>
			</strong>
		</template>
	</v-progress-circular>
</template>

<style scoped>

</style>