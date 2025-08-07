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
});
const selectedArray = ref<any[]>([]);
const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('date'),
		key: 'createdAt',
		align: 'center',
		sortable: false,
		value: (item: any) => useDateFormat(item.createdAt, 'DD/MM/YYYY'),
		width: 100
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		align: 'center',
		width: 150
	},
	{
		title: $t('invoice'),
		key: 'invoiceNumber',
		sortable: false,
		align: 'center',
		width: 100
	},
	{
		title: $t('laborCost'),
		key: 'labourCost',
		sortable: false,
		align: 'end',
		value: (item: any) => formatCurrency(item.amount.laborCost),
	},
	{
		title: '',
		key: 'action',
		align: 'end',
		sortable: false,
	}
];
const totalLaborCost = computed(() => {
	return (selectedArray.value ?? []).reduce((acc, cur) =>
		acc + cur.amount.laborCost, 0
	)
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
					v-model:selected="selectedArray"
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
				min-width="600"
				max-width="600"
				class="ma-1 rounded pa-0 text-body-2"
				elevation="2"
			>
				<v-data-table-virtual
					hover
					fixed-header
					density="comfortable"
					:headers
					:height="$vuetify.display.height- 156"
					v-model:items="selectedArray"
				>
					<template #item.index="{index}">{{ index + 1 }}.</template>
					<template #item.customerId="{value}">
						<LogicCustomer
							:id="value"
							#="{customerName}"
						>
							<div class="text-primary">{{ customerName }}</div>
						</LogicCustomer>
					</template>
					<template #item.labourCost="{value}">
						<span class="font-weight-bold">{{ value }}</span>
					</template>
					<template #item.action="{index}">
						<v-btn
							color="error"
							variant="text"
							density="comfortable"
							size="small"
							icon="$cancel"
							@click="selectedArray.splice(index, 1)"
						/>
					</template>
					<template #bottom>
						<div class="border-b border-t d-flex flex-row align-center pa-1">
							<div>បញ្ជីសរុប៖</div>
							<v-chip class="font-weight-bold">{{ selectedArray.length }}</v-chip>
							<v-spacer/>
							<div>{{ $t('laborCost') + $t('total') }}:</div>
							<v-chip class="font-weight-bold">{{ formatCurrency(totalLaborCost) }}</v-chip>
							<div>x 10% = {{ formatCurrency(totalLaborCost * 0.1) }}</div>
						</div>
						<div class="pa-1">
							<v-btn
								block
								height="50"
							>Create
							</v-btn>
						</div>
					</template>
				</v-data-table-virtual>
			</v-sheet>
		</div>
	</v-card>
</template>

<style scoped>

</style>