<script
	setup
	lang="ts"
>
const props = defineProps<{
	carts: any[]
}>()

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'update'): void
}>()
const title = $t('setDynamicLaborCost');
const icon = 'calculator-variant';
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close')"
	>
		<div>{{ carts }}</div>
	</UtilDialogCard>
</template>

<style scoped>

</style>