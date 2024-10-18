<script
	setup
	lang="ts"
>
defineProps<{
	value: string
}>();

const map = useState<any>('CurrentStatusStage')
</script>

<template>
	<v-chip
		:color="map[value].color"
		:prepend-icon="map[value].icon"
		:text="$t(map[value].title)"
	/>
</template>

<style scoped>

</style>