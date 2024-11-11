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
	<v-hover #default="{props, isHovering}">
		<v-card
			:color="map[value]?.color"
			width="180"
			v-if="value"
			v-bind="props"
			rounded
			class="d-flex flex-column ga-1 align-center justify-center py-1 my-1 cursor-pointer"
			:variant="isHovering ? 'flat' : 'tonal'"
		>
			<div>{{ $t(map[value]?.title) }}</div>
			<div>
				<v-icon
					size="30"
					:icon="map[value]?.icon"
				/>
			</div>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>