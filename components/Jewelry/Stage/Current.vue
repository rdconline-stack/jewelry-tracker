<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	value: string
	size?: 'small' | string
}>(), {});

const map = useState<any>('CurrentStatusStage', () => {
	return {}
});
</script>

<template>
	<v-chip
		:size
		:color="map[value]?.color"
		:prepend-icon="map[value]?.icon"
		:text="$t(map[value]?.title)"
	/>
</template>

<style scoped>

</style>