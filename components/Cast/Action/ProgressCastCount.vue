<script
	setup
	lang="ts"
>
const prop = defineProps<{
	isBroken: boolean,
	totalFinished: number,
	totalBroken: number,
	totalCount: number,
}>();
const emit = defineEmits<{
	(e: 'click:selected'): void;
}>()
const modelValue = computed(() => prop.totalFinished / prop.totalCount * 100);

</script>

<template>
	<v-progress-circular
		@click="emit('click:selected')"
		size="60"
		width="7"
		:color="isBroken ? 'grey': colorPercent(modelValue)"
		:rotate="360"
		:model-value="modelValue"
	>
		<template #default>
			<strong v-if="!isBroken">{{ totalFinished }}/{{ totalCount }}</strong>
			<v-icon
				v-if="isBroken"
				color="grey"
				icon="mdi-image-broken-variant"
			></v-icon>
		</template>
	</v-progress-circular>
</template>

<style scoped>

</style>