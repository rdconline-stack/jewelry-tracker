<script
	setup
	lang="ts"
>

const prop = defineProps<{
	filter: any,
	pagination: any,
}>()
const emits = defineEmits<{
	(e: 'close'): void
}>()

const loading = ref(false);
const items = ref<any[]>([]);
const fetchData = async () => {
	loading.value = true;
	const {
		records
	} = await useSampleInvoice().list({
		startDate: prop.filter.startDate,
		endDate: prop.filter.endDate,
		page: 1,
		limit: prop.pagination.totalRecord,
	});
	if (records) {
		items.value = records;
	}
	loading.value = false;
}
const total = computed(() => {
	const filtered = items.value;
	let paid: number = 0;
	let all: number = 0;
	let deleted: number = 0;
	let unpaid: number = 0;
	
	if (items.value && items.value.length > 0) {
		filtered.forEach(item => {
			const totalItems = sumArray(item.items, 'total')
			all = all + totalItems;
			if (item.status == 'created') {
				unpaid = unpaid + totalItems;
			}
			if (item.status == 'deleted') {
				deleted = deleted + totalItems;
			}
			if (item.status == 'paid') {
				paid = paid + totalItems;
			}
		})
		
	}
	return {
		paid,
		all,
		deleted,
		unpaid
	}
})

const status = (st: string) => {
	return invoiceSampleStatuses.find((item: any) => item.value == st)
}
const print = () => {
	printElement('paperBetweenCreatedAt')
}

onMounted(() => {
	fetchData()
})

</script>

<template>
	<UtilDialogCard
		icon="note-check"
		title="តារាងវិក្កយបត្រ"
		@close="emits('close')"
	>
		<v-sheet
			min-width="600"
			height="500"
			class="pt-16"
			v-if="loading"
		>
			<UtilLoading/>
		</v-sheet>
		<v-sheet
			min-width="700"
			height="500"
			class="overflow-y-auto pa-2"
			v-if="!loading"
		>
			<div id="paperBetweenCreatedAt">
				<div class="d-flex flex-row justify-center ga-1 py-2">
					តារាងវិក្កយបត្របុងដៃ ចន្លោះថ្ងៃ <b>{{ useDateFormat(filter.startDate, 'DD/MM/YYYY') }}</b> - <b>{{
						useDateFormat(filter.endDate, 'DD/MM/YYYY')
					}}</b>
				</div>
				<table class="w-100 table-bordered">
					<thead>
					<tr>
						<th style="width: 20px">ល.រ</th>
						<th>ស្ថានភាព</th>
						<th>ប្រភេទ</th>
						<th>លេខវិក្កយបត្រ</th>
						<th>កាលបរិច្ឆេទ</th>
						<th>អតិថិជន</th>
						<th>ចំនួន</th>
						<th>សរុប</th>
					</tr>
					</thead>
					<tbody>
					
					<tr
						v-for="(item, index) in items"
						:key="index"
						:class="item.status== 'deleted' ?  'text-decoration-line-through' : ''"
					>
						<td
							style="width: 20px"
							class="text-center"
						>{{ index + 1 }}
						</td>
						<td>{{ item.status != 'created' ? status(item.status)?.title : '' }}</td>
						<td class="pl-2">
							<span v-if="item.type == 'jewelry'">គ្រឿង</span>
							<span v-if="item.type == 'stone'">ត្បូង</span>
						</td>
						<td>{{ item.metadata?.invoiceNumber }}</td>
						<td class="text-center">{{ useDateFormat(item.createdAt, 'DD/MM/YYYY').value }}</td>
						<td class="text-center">{{ item.metadata?.customer }}</td>
						<td class="text-center">{{ item.items.length }}</td>
						<td class="text-end">{{ formatCurrency(sumArray(item.items, 'total')) }}</td>
					</tr>
					</tbody>
				</table>
				
				
				<table class="w-100 table-bordered mt-2">
					<thead>
					<tr>
						<th
							width="25%"
							class="text-center"
						>លុប
						</th>
						<th
							width="25%"
							class="text-center"
						>ទូទាត់រួច
						</th>
						<th
							width="25%"
							class="text-center"
						>មិនទាន់ទូទាត់
						</th>
						<th
							width="25%"
							class="text-center"
						>សរុប
						</th>
					</tr>
					<tr>
						<th class="text-cente text-error">{{ formatCurrency(total.deleted) }}</th>
						<th class="text-center text-success font-weight-bold">{{ formatCurrency(total.paid) }}</th>
						<th class="text-center font-weight-bold text-indigo-accent-4">{{
								formatCurrency(total.unpaid)
							}}
						</th>
						<th class="text-center">{{ formatCurrency(total.all) }}</th>
					</tr>
					</thead>
				</table>
			</div>
		</v-sheet>
		<template #submit>
			<v-btn
				:disabled="loading"
				@click="print"
				text="print"
				append-icon="mdi-printer"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>
table, th, td {
	@media print {
		font-size: 10px;
		
	}
}

div {
	@media print {
		font-size: 11px;
	}
}


th, td {
	padding-left: 3px;
	padding-top: 3px;
	padding-bottom: 3px;
}

thead, tfoot {
	@media print {
		page-break-inside: unset;
	}
}

tr {
	@media print {
		page-break-inside: avoid;
	}
}

.table-bordered {
	border-collapse: collapse;
}

.table-bordered tr {
	border: 1px solid grey;
}

/*.table-bordered td {*/
/*    border: 1px solid grey;*/
/*}*/
.table-bordered th {
	border: 1px solid grey;
}

.table-bordered {
	@media print {
		
		border-collapse: collapse;
	}
}

.table-bordered tr {
	@media print {
		border: 1px solid grey;
	}
}

.table-bordered td {
	@media print {
		padding: 3px;
	}
	/*border: 1px solid grey;*/
}

.table-bordered th {
	@media print {
		padding: 3px;
		border: 1px solid grey;
	}
}
</style>