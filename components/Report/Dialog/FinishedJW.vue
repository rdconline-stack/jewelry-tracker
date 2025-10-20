<script
	setup
	lang="ts"
>
const props = defineProps<{
	items: any,
}>()
const emit = defineEmits<{
	(e: 'close'): void
}>();
const title = $t('finished') + $t('jw');
const icon = 'check-circle';
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="success"
		@close="emit('close')"
	>
		<div>
			<v-data-table
				:height="500"
				:items
			>
			</v-data-table>
			<div>{{ $t('weight') }}: {{ sumKeys(items, ['weight']) }}</div>
			<div>{{ $t('net') }}: {{ sumKeys(items, ['weightNet']) }}</div>
		</div>
	</UtilDialogCard>
</template>

<style scoped>

</style>