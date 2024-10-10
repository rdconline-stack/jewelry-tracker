<script
	setup
	lang="ts"
>
defineProps<{
	step: string;
}>()
const steps = useCast().productStep();
const map = useState<any>('ProductionStepMap');
</script>

<template>
	<slot :steps="steps"/>
	<v-icon
		v-if="step"
		:icon="map[step].icon "
	/>
</template>

<style scoped>

</style>