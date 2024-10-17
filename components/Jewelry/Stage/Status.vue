<script
	setup
	lang="ts"
>
defineProps<{
	value: string;
}>()
const map = useState<any>('StageJewelryMap')
</script>

<template>
	<div
		v-if="value"
		class="d-flex flex-column ga-1 align-center"
	>
		<div>{{ $t(map[value].title) }}</div>
		<div>
			<v-icon
				size="30"
				:icon="map[value].icon"
			/>
		</div>
	</div>
</template>

<style scoped>

</style>