<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>()

const status = ref<'empty' | 'pending' | 'approved'>('empty')
</script>

<template>
	<v-sheet
		border
		rounded
		class="pa-2 pb-0"
	>
		<v-timeline
			v-if="status === 'empty'"
			size="small"
			line-color="warning"
			density="compact"
			direction="horizontal"
			align="center"
			line-thickness="1"
		>
			
			<v-timeline-item
				icon="mdi-abacus"
				fill-dot
				dot-color="transparent"
				hide-opposite
			>
			</v-timeline-item>
		
		</v-timeline>
	</v-sheet>
</template>

<style scoped>

</style>