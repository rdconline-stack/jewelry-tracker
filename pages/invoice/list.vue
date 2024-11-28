<script
	setup
	lang="ts"
>

import type {Header} from "~/types/type";

const status = computed(() => {
	const statuses = useState<any>('statusInvoices')
	if (statuses.value && statuses.value.length > 0) {
		return statuses.value
	}
	return []
});
const statusPayment = computed(() => {
	const statuses = useState<any>('statusPayments')
	if (statuses.value && statuses.value.length > 0) {
		return statuses.value
	}
	return []
});

const statusMap = useState<any>('statusInvoiceMap')
const statusPaymentMap = useState<any>('statusPaymentMap')

const filter = ref({
	status: null,
	paymentStatus: null,
	search: null
});
const btnRef = ref()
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
	{
		title: $t('prepaid'),
		key: 'prePaid',
		sortable: false,
		width: 100,
		value: (item: any) => '$' + formatNumber(item.prepaid)
	},
	// {
	// 	title: $t('discount'),
	// 	key: 'discount',
	// 	sortable: false,
	// 	width: 100
	// },
	{
		title: $t('paid'),
		key: 'paid',
		sortable: false,
		width: 100,
		value: (item: any) => '$' + formatNumber(item.paidAmount)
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
				<div class="pl-2 pb-2 ga-2 d-flex flex-row align-center">
					<button
						class="d-none"
						ref="btnRef"
						@click="onFilter(filter)"
					></button>
					<v-responsive
						max-width="220"
						class="pt-2"
					>
						<v-select
							:label="$t('status')"
							:items="status"
							hide-details
							clearable
							v-model="filter.status"
						>
							<template #selection="{item}">
								<div
									class="d-flex flex-row justify-space-between ga-3 "
									:class="`text-${item.raw.color}`"
								>
									<span>{{ $t(item.raw.value) }}</span>
									<v-icon :icon="item.raw.icon"/>
								</div>
							</template>
							<template #item="{item, props}">
								<v-list-item
									v-bind="props"
									:append-icon="item.raw.icon"
								>
									<template #title>
										<div>{{ $t(item.raw.title) }}</div>
									</template>
									<template #append>
										<v-icon
											:color="item.raw.color"
											:icon="item.raw.icon"
										/>
									</template>
								</v-list-item>
							</template>
						</v-select>
					</v-responsive>
					<v-responsive
						max-width="240"
						class="pt-2"
					>
						<v-select
							:label="$t('payment')"
							:items="statusPayment"
							hide-details
							clearable
							v-model="filter.paymentStatus"
						>
							<template #selection="{item}">
								<div
									class="d-flex flex-row justify-space-between ga-3 "
									:class="`text-${item.raw.color}`"
								>
									<span class="font-weight-bold">{{ $t(item.raw.title) }}</span>
									<v-icon :icon="item.raw.icon"/>
								</div>
							</template>
							<template #item="{item, props}">
								<v-list-item
									v-bind="props"
									:append-icon="item.raw.icon"
								>
									<template #title>
										<div>{{ $t(item.raw.title) }}</div>
									</template>
									<template #append>
										<v-icon
											:color="item.raw.color"
											:icon="item.raw.icon"
										/>
									</template>
								</v-list-item>
							</template>
						</v-select>
					</v-responsive>
					<v-responsive
						max-width="220"
						class="pt-2"
					>
						<v-text-field
							:label="$t('search')"
							append-inner-icon="$search"
							hide-details
							v-model="filter.search"
							@keydown.enter="onFilter(filter)"
						/>
					</v-responsive>
					<v-responsive class="pt-2">
						<v-btn
							:loading
							:disabled="loading"
							icon="$search"
							@click="onFilter(filter)"
						/>
					</v-responsive>
				</div>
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
			<template #item.prePaid="{value}">
				<span class="text-indigo">{{ value }}</span>
			</template>
			<template #item.paid="{value}">
				<span class="text-indigo">{{ value }}</span>
			</template>
			<template #item.balance="{value, item}">
				<b :class="item.paidAmount > 0 ? 'text-error': ''">{{ value }}</b>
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