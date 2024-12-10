<script
	setup
	lang="ts"
>

import type {Header} from "~/types/type";


const statusMap = useState<any>('statusInvoiceMap')
const statusPaymentMap = useState<any>('statusPaymentMap')

const filter = ref({});
const btnRef = ref();

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('status'),
		key: 'status',
		sortable: false,
		width: 120,
		align: 'center'
	},
	{
		title: $t('invoiceNumber'),
		key: 'invoiceNumber',
		sortable: false
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		width: 180,
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		sortable: false,
		width: 200,
		align: 'center'
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile',
		sortable: false,
		width: 200,
		align: 'center',
		fixed: true
	},
	
	
	{
		title: $t('total'),
		key: 'total',
		sortable: false,
		width: 100,
		value: (item: any) => '$' + formatNumber(item.totalAmount)
	},
	// {
	// 	title: $t('prepaid'),
	// 	key: 'prePaid',
	// 	sortable: false,
	// 	width: 100,
	// 	value: (item: any) => '$' + formatNumber(item.prepaid)
	// },
	{
		title: $t('paid'),
		key: 'paid',
		sortable: false,
		width: 100,
		align: 'end',
		value: (item: any) => ' $' + formatNumber(item.paidAmount)
	},
	{
		title: $t('balance'),
		key: 'balance',
		sortable: false,
		width: 100,
		align: 'end',
		value: (item: any) => '$' + formatNumber(item.remainAmount)
	},
	{
		title: $t('overdueDate'),
		key: 'dueDate',
		align: 'center',
		sortable: false,
		width: 150
	},
	{
		title: $t('payment'),
		key: 'paymentStatus',
		sortable: false,
		width: 130,
		align: 'center'
	},
	
	// {
	// 	key: 'action',
	// 	width: 80,
	// 	sortable: false
	// }

]);
const itemsPerPage = ref(15);

const detail = (id: number) => {
	navigateTo({
		name: 'invoice-detail-id',
		params: {
			id: id
		}
	})
	
}


onMounted(() => {
	btnRef.value.click();
})
</script>

<template>
	
	
	<UtilTableServer
		:item-per-page="itemsPerPage"
		url="/api/pos_v2/list"
		#default="{loading, items, pagination, handlerPagination, movePage, currentPage, onFilter}"
	>
		<v-data-table-server
			hover
			fixed-header
			density="comfortable"
			:loading
			:headers
			:items-length="pagination?.totalRecords || 0"
			:items
			:height="$vuetify.display.height - 210"
		>
			<template #top>
				<button
					ref="btnRef"
					@click="onFilter(filter)"
					class="d-none"
				></button>
				<GemStoneFilterInvoice
					v-model:filter="filter"
					@update:filtered="onFilter(filter)"
				>
					<template #extend>
						<v-btn
							:loading
							:disabled="loading"
							icon="$search"
							@click="onFilter(filter)"
						/>
					</template>
				</GemStoneFilterInvoice>
				<v-divider/>
			</template>
			<template #no-data>
				<UtilEmpty :text="$t('noData') +  '!'"/>
			</template>
			<template #item.status="{value}">
				
				<v-sheet
					width="120"
					class="d-flex d-block"
				>
					<v-chip
						class="w-100 d-flex flex-row justify-center ga-2"
						label
						:color="statusMap[value].color"
					>
						<v-icon :icon="statusMap[value].icon"/>
						<b class="pl-2">{{ $t(statusMap[value].title) }}</b>
					</v-chip>
				</v-sheet>
			</template>
			<template #item.invoiceNumber="{value,item}">
				<v-hover #default="{isHovering, props}">
					<div
						:class="{'text-decoration-underline cursor-pointer text-indigo font-weight-bold': isHovering}"
						v-bind="props"
						@click="detail(item.id)"
					>
						{{ value }}
					</div>
				</v-hover>
			</template>
			<template #item.customerId="{value}">
				<LogicCustomer
					v-if="value"
					:id="value"
					#default="{
					customerName, group, phone
				}"
				>
					<div class="d-flex flex-column">
						<div><b>{{ group }}</b>-{{ customerName }}</div>
						<div>{{ phone }}</div>
					</div>
				</LogicCustomer>
			</template>
			<template #item.paymentStatus="{value}">
				
				<v-sheet
					width="120"
					class="d-flex d-block"
				>
					<v-chip
						class="w-100 d-flex flex-row justify-center ga-2"
						:color="statusPaymentMap[value].color"
						variant="text"
					>
						<b class="pr-1">{{ $t(statusPaymentMap[value].title) }}</b>
						<v-icon :icon="statusPaymentMap[value].icon"/>
					</v-chip>
				</v-sheet>
			</template>
			<template #item.total="{value}">
				<b>{{ value }}</b>
			</template>
			<template #item.paid="{value, item}">
				<b :class="item.totalAmount == item.paidAmount ? 'text-success':''">{{ value }}</b>
			</template>
			<template #item.balance="{value, item}">
				<span :class="item.remainAmount > 0 ? 'text-error': 'text-success'">{{ value }}</span>
			</template>
			<template #item.createdAt="{value}">
				<div class="d-flex justify-center ">
					<UtilDateView
						:date="value"
						v-if="value"
						format="DD/MM/YYYY hh:mm A"
					/>
				</div>
			</template>
			<template #item.createdByProfile="{value}">
				<UtilUserCreatedByProfile :item="value"/>
			</template>
			<template #bottom>
				<v-divider/>
				<div class="d-flex text-body-2 align-center justify-end pa-2 ga-2 py-1">
					<div>{{ $t('itemsPerPageText') }}:</div>
					<v-sheet width="95">
						<v-select
							v-model="itemsPerPage"
							variant="outlined"
							density="compact"
							hide-details
							:items="[10,20,30,50,100]"
							@update:model-value="handlerPagination({limit: $event})"
						/>
					</v-sheet>
					<v-btn
						:disabled="currentPage ===  1"
						density="comfortable"
						icon="mdi-arrow-left"
						variant="tonal"
						rounded
						@click="movePage(false)"
					></v-btn>
					
					<div class="mx-2 text-caption">
						{{ $t('pageNumber') }} {{ pagination?.page }} - {{ pagination?.totalPage }} of
						{{ pagination?.totalRecord }}
					</div>
					
					<v-btn
						:disabled="pagination?.page === pagination?.totalPage || pagination?.totalPage === 1"
						density="comfortable"
						icon="mdi-arrow-right"
						variant="tonal"
						rounded
						@click="movePage(true)"
					></v-btn>
				</div>
			</template>
		</v-data-table-server>
	</UtilTableServer>
</template>

<style scoped>

</style>