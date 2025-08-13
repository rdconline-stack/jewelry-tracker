<script
	setup
	lang="ts"
>
import {IncentiveFormSubmit} from "#components";

const prop = defineProps<{
	group?: any
}>()
const emit = defineEmits<{
	(e: 'close', response?: any): void;
}>();
const filter = ref({
	isIncentive: false,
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
		width: 20,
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
		align: 'start',
		width: 120
	},
	{
		title: $t('invoice'),
		key: 'invoiceNumber',
		sortable: false,
		align: 'center',
		width: 100
	},
	{
		title: 'ឈ្នួល',
		key: 'labourCost',
		sortable: false,
		align: 'end',
		value: (item: any) => formatCurrency(item.amount.laborCost),
		width: 75
	},
	{
		title: 'បំរែបំរួល',
		key: 'additionalLaborCost',
		sortable: false,
		align: 'end',
		value: (item: any) => item.additionalLaborCost ? formatCurrency(item.additionalLaborCost) : undefined,
		width: 65
	},
	{
		title: 'សរុប',
		key: 'total',
		sortable: false,
		align: 'end',
		value: (item: any) => formatCurrency(Number(item.amount.laborCost) + Number(item.additionalLaborCost)),
		width: 75
	},
	{
		title: '',
		key: 'action',
		align: 'end',
		sortable: false,
		width: 30
	}
];
const total = computed(() => {
	const totalLaborCost = (selectedArray.value ?? []).reduce((acc, cur) =>
		acc + cur.amount.laborCost, 0
	)
	const totalAdditionalLaborCost = (selectedArray.value ?? []).reduce((acc, cur) =>
		acc + cur.additionalLaborCost, 0
	)
	return {
		laborCost: totalLaborCost,
		additionalLaborCost: totalAdditionalLaborCost,
		sum: Number(totalLaborCost + totalAdditionalLaborCost)
	}
});

const dialog = ref(false);
const component = shallowRef();
const bindDataEvent = shallowRef({
	event: {},
	prop: {}
})
const onFormSubmit = () => {
	component.value = IncentiveFormSubmit;
	bindDataEvent.value = {
		prop: {
			arrayObj: selectedArray.value
		},
		event: {
			close: (response: any) => {
				if (response) {
					emit('close', response);
				}
				dialog.value = false
			}
		}
	}
	if (selectedArray.value && selectedArray.value.length > 0)
		dialog.value = true;
}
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
				<div class="d-flex flex-row align-center ga-2 px-2 justify-space-between text-body-1">
					<div>បង្កើតបញ្ជីភាគរយលក់សម្រាប់៖</div>
					<v-chip
						class="font-weight-bold"
						variant="elevated"
						:color="group.color"
					>{{ group.code }}
					</v-chip>
				</div>
			</template>
			<template #append>
			</template>
		</v-toolbar>
		<div class="d-flex flex-row">
			<div class="flex-fill overflow-x-auto">
				<InvoiceSaleTable
					mode="incentive"
					v-model:selected="selectedArray"
					v-model:filter-model="filter"
				>
					<template #filter="{eventFilter}">
					
					</template>
				</InvoiceSaleTable>
			</div>
			<v-sheet
				min-width="680"
				max-width="680"
				class="ma-1 rounded pa-0 text-body-2"
				elevation="2"
			>
				<v-data-table-virtual
					hover
					fixed-header
					:headers
					:height="$vuetify.display.height- 156"
					v-model:items="selectedArray"
				>
					<template #no-data>
						<UtilEmptyList
							text="ជ្រើសរើសវិក្កយបត្រ!"
						/>
					</template>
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
					<template #item.additionalLaborCost="{value}">
						<span class="text-error">{{ value }}</span>
					</template>
					<template #item.total="{value}">
						<b class="text-primary">{{ value }}</b>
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
						<div class="border-b border-t d-flex flex-row align-center pa-1 ga-1">
							<div>បញ្ជីសរុប៖</div>
							<v-chip class="font-weight-bold">{{ selectedArray.length }}</v-chip>
							<v-spacer/>
							<div>{{ $t('laborCost') + $t('total') }}:</div>
							<div class="font-weight-bold">{{ formatCurrency(total.laborCost) }}</div>
							<div
								class="text-error"
								v-if="total.additionalLaborCost"
							>{{ formatCurrency(total.additionalLaborCost) }}
							</div>
							=
							<v-sheet
								min-width="50"
								class="text-end font-weight-bold text-body-1 mr-1"
							>{{ formatCurrency(total.sum) }}
							</v-sheet>
							<div>x 10% =
							</div>
							<v-sheet
								min-width="70"
								class="text-end"
							>{{ formatCurrency(total.sum * 0.1, 'standard', 2) }}
							</v-sheet>
						</div>
						<div class="pa-1">
							<v-btn
								@click="onFormSubmit"
								:disabled="selectedArray.length === 0"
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
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="component"
			v-bind="bindDataEvent.prop"
			v-on="bindDataEvent.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>