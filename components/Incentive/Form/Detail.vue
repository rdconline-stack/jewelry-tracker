<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any;
}>();

const emit = defineEmits<{
	(e: 'close', response?: any): void;
}>()

const loading = ref(false);
const responseData = ref<any>()
const fetchDetail = async () => {
	loading.value = true;
	try {
		responseData.value = await useSale().detailIncentiveById(prop.item.id);
	} catch (error) {
		console.error(error);
	} finally {
		loading.value = false;
	}
};

const actions = computed(() => {
	return [
		{
			title: 'ទូទាត់',
			color: 'success',
			icon: 'mdi-check-circle-outline',
			value: 'approved',
			validate: responseData.value.status === 'pending' && useMenu().checkKey('incentive:approved'),
		},
		{
			title: 'លុប',
			icon: 'mdi-delete-empty',
			color: 'error',
			value: 'deleted',
			validate: responseData.value.status === 'pending' && useMenu().checkKey('incentive:deleted'),
		}
	]
});
const selectedAction = ref()

const onPrint = () => {
	printElement('incentive' + prop.item.id)
}
const dialog = ref(false)
const selectAction = (obj: any) => {
	selectedAction.value = obj
	dialog.value = true
}

const loadingUpdate = ref(false);
const responseSubmit = ref(null);
const updateStatus = async () => {
	loadingUpdate.value = true
	if (selectedAction.value)
		try {
			responseSubmit.value = await useSale().updateStatusIncentive({
				id: prop.item.id,
				status: selectedAction.value.value,
			})
		} catch (error) {
			console.error(error)
		} finally {
			dialog.value = false
			loadingUpdate.value = false
			await fetchDetail()
		}
	
}
const statusMap = useState('incentiveMap', () => {
	return {}
})
onMounted(() => {
	fetchDetail();
})
</script>

<template>
	<UtilDialogCard
		:title="`បញ្ជីភាគរយលក់លេខ ${item.icNumber}`"
		icon="file-percent-outline"
		@close="emit('close',responseSubmit)"
	>
		<template #header>
			<v-chip
				v-if="responseData && responseData.status !== 'pending'"
				size="small"
				variant="flat"
				:append-icon="statusMap[responseData.status]?.icon"
				:color="statusMap[responseData.status]?.color"
			>{{ statusMap[responseData.status]?.title }}
			</v-chip>
			<v-spacer/>
			<v-chip
				size="small"
				variant="text"
			>{{ item.customerGroup }}
			</v-chip>
		</template>
		<v-sheet
			min-width="600"
			max-width="700"
			height="700"
			class="overflow-y-auto"
		>
			<UtilLoading v-if="loading"/>
			<div
				v-else-if="responseData"
				:id="'incentive'+item.id"
				class="override-print-font-size"
			>
				<div class="d-flex flex-row justify-space-between override-print-font-size">
					<div class="font-weight-bold">{{ responseData?.icNumber }}</div>
					<div>{{ useDateFormat(responseData?.createdAt, 'DD/MM/YYYY hh:mm A') }}</div>
				</div>
				<div class="d-flex flex-row justify-center align-center override-print-font-size ">
					<span>បញ្ជីភាគរយកម្ទេច៖</span><b> {{ responseData?.customerGroup }}</b>
				</div>
				<table
					class="mt-2"
					width="100%"
				>
					<thead>
					<tr>
						<th>ល.រ</th>
						<th>កាលបរិច្ឆេទចេញ</th>
						<th>អតិថិជន</th>
						<th width="100">លេខវិក្កយប័ត្រ</th>
						<th width="40">ឈ្នួល</th>
						<th width="30">បំរែបំរួល</th>
						<th width="40">សរុប</th>
					</tr>
					</thead>
					<tbody>
					<tr v-for="(invoice, index) in (responseData?.invoices ?? [])">
						<td class="text-center">{{ index + 1 }}.</td>
						<td class="text-center">{{ useDateFormat(invoice?.createdAt, 'DD/MM/YYYY') }}</td>
						<td>
							<LogicCustomer
								:id="invoice.customerId"
								#default="{
								customerName
							}"
							>
								{{ customerName }}
							</LogicCustomer>
						</td>
						<td
							class="text-center"
						
						>{{ invoice.invoiceNumber }}
						</td>
						<td class="text-end pr-2">{{ formatCurrency(invoice.laborCost) }}
						</td>
						<td class="text-end pr-2 text-error">
							<span v-if="invoice.additionalLaborCost">{{
									formatCurrency(invoice.additionalLaborCost)
								}}</span>
						</td>
						<td class="text-end pr-2">{{
								formatCurrency(Number(invoice.laborCost) + Number(invoice.additionalLaborCost))
							}}
						</td>
					</tr>
					</tbody>
				</table>
				<div
					id="break_page"
					class="d-flex flex-row justify-space-between pt-2"
				>
					<div></div>
					<div>
						<table>
							<thead>
							<tr>
								<th class="font-weight-regular">សរុបឈ្នួល៖</th>
								<th class="text-end font-weight-regular pr-2">{{
										formatCurrency(responseData?.totalLaborCost)
									}}
								</th>
							</tr>
							<tr>
								<th class="font-weight-regular">បំរែបំរួល៖</th>
								<th class="text-end font-weight-regular pr-2 text-error">{{
										formatCurrency(responseData?.totalAdditionalLaborCost)
									}}
								</th>
							</tr>
							<tr>
								<th class="font-weight-regular">ភាគរយ៖</th>
								<th class="text-end font-weight-regular pr-2">{{
										Math.ceil(responseData?.percentIncentive)
									}}%
								</th>
							</tr>
							<tr>
								<th width="100">សរុបទទួល៖</th>
								<th
									width="110"
									class="text-end pr-2"
								>{{ formatCurrency(responseData?.totalIncentiveAmount, 'standard', 2) }}
								</th>
							</tr>
							</thead>
						</table>
					</div>
				</div>
			</div>
		
		</v-sheet>
		<template #submit>
			<v-menu
				location="top"
			>
				<template v-slot:activator="{ props }">
					<v-btn
						v-if="responseData && responseData.status == 'pending'"
						variant="elevated"
						color="primary"
						append-icon="mdi-menu-up"
						v-bind="props"
					>
						{{ $t('updateInfo') }}
					</v-btn>
				</template>
				
				<v-list class="ma-0 pa-0">
					<v-list-item
						v-for="(action, index) in actions"
						:key="index"
						:base-color="action.color"
						:disabled="!action.validate"
						@click="selectAction(action)"
					>
						<template #prepend>{{ action.title }}</template>
						<template #append>
							<v-icon :icon="action.icon"/>
						</template>
					</v-list-item>
				</v-list>
			</v-menu>
			<v-btn
				variant="tonal"
				text="print"
				append-icon="$printer"
				@click="onPrint"
			/>
		</template>
	</UtilDialogCard>
	<v-dialog
		v-model="dialog"
		max-width="335"
		persistent
	>
		<v-card
			v-if="selectedAction"
		>
			<template #prepend>
				<v-avatar
					variant="tonal"
					:color="selectedAction.color"
					:icon="selectedAction.icon"
				/>
			</template>
			<template #title>
				<span class="text-body-1">ផ្ទៀងផ្ទាត់បញ្ជាក់ {{ selectedAction.title }} ?</span>
			</template>
			<template v-slot:actions>
				<v-btn @click="dialog = false">
					Cancel
				</v-btn>
				<v-spacer></v-spacer>
				<v-btn
					variant="flat"
					:loading="loadingUpdate"
					:disabled="loadingUpdate"
					@click="!loadingUpdate ? updateStatus() : undefined"
				>
					confirm
				</v-btn>
			</template>
		</v-card>
	</v-dialog>
</template>

<style scoped>
.override-print-font-size {
	font-size: 14px;
	@media print {
		font-size: 11px;
		
	}
}

th {
	padding: 5px 0 5px 0;
	text-align: center;
	font-size: 12px;
	@media print {
		font-size: 11px;
	}
}

table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
	
}

thead {
	@media print {
		page-break-inside: unset;
	}
}

td {
	padding: 5px 0 5px 5px;
	@media print {
		font-size: 11px;
	}
}


tr {
	@media print {
		page-break-inside: avoid;
	}
}

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>