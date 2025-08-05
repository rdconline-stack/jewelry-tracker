<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close'): void;
}>();
</script>

<template>
	<v-card>
		<v-toolbar density="compact">
			<template #prepend>
				<v-btn
					text="close"
					prepend-icon="$close"
					rounded
					variant="tonal"
					@click="emit('close')"
				/>
			</template>
		</v-toolbar>
		<div class="d-flex flex-row align-center">
			<div class="flex-fill overflow-x-auto">
				<InvoiceSaleTable/>
			</div>
			<v-sheet min-width="500">
			
			</v-sheet>
		</div>
	</v-card>
</template>

<style scoped>

</style>