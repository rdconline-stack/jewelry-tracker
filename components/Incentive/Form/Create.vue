<script
	setup
	lang="ts"
>
const prop = defineProps<{
	group?: any
}>()
const emit = defineEmits<{
	(e: 'close'): void;
}>();
const filter = ref({
	isPaid: true,
	invoiceNumber: null,
	customerGroup: prop.group ? prop.group.code : null,
})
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
			<template #append>
				<div class="d-flex flex-row justify-space-between">
					<v-chip
						class="font-weight-bold"
						variant="flat"
						:color="group.color"
					>{{ group.code }}
					</v-chip>
					<v-spacer/>
				</div>
			</template>
		</v-toolbar>
		<div class="d-flex flex-row">
			<div class="flex-fill overflow-x-auto">
				<InvoiceSaleTable
					mode="incentive"
					v-model:filter-model="filter"
				>
					<template #filter="{eventFilter}">
						<div>
							<v-checkbox
								:label="$t('paid')"
								density="compact"
								hide-details
								v-model="filter.isPaid"
							/>
						</div>
						<div>
							<v-text-field
								placeholder="លេខវក្កយបត្រ"
								:label="$t('search')"
								min-width="180"
								hide-details
								append-inner-icon="$search"
								v-model="filter.invoiceNumber"
								@keydown.enter="eventFilter"
							/>
						</div>
					</template>
				</InvoiceSaleTable>
			</div>
			<v-sheet
				:height="$vuetify.display.height- 48"
				min-width="500"
				class="bg-amber-lighten-5"
			>
			
			</v-sheet>
		</div>
	</v-card>
</template>

<style scoped>

</style>