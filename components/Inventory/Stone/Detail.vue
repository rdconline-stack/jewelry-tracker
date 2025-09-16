<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>()

</script>

<template>
	<v-card>
		<v-toolbar>
			<template #prepend>
				<v-btn
					rounded
					text="close"
					prepend-icon="mdi-close"
					variant="tonal"
					class="font-weight-bold"
					@click="emit('close')"
				/>
				<span class="px-2">{{ $t('information') }}</span>
			</template>
		</v-toolbar>
		<div class="d-flex flex-row">
			<v-sheet
				min-width="500"
			>
				<HelpJsonObj :obj="item"/>
			</v-sheet>
			<div class="flex-fill pa-1">
				<InventoryStoneUtilTransaction :items="item.stockTransactions  ?? []"/>
			</div>
		</div>
	</v-card>
</template>

<style scoped>

</style>