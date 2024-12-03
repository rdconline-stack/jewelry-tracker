<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const itemsPerPage = ref(25);
const refBtn = ref()
const filter = ref({});
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile'
	},
	{
		title: $t('invoiceNumber'),
		key: 'invoiceNumber',
		sortable: false
	},
	{
		title: $t('photo'),
		key: 'photoUrls',
		align: 'center',
		sortable: false
	},
	{
		title: $t('paymentMethod'),
		key: 'paymentMethod'
	},
	{
		title: $t('paymentType'),
		key: 'paymentType'
	},
	{
		title: $t('totalAmount'),
		key: 'totalAmount',
		value: (item: any) => `$${formatNumber(item.totalAmount)}`
	},
	{
		title: $t('paidAmount'),
		key: 'paidAmount',
		value: (item: any) => `$${formatNumber(item.paidAmount)}`
	},
	{
		title: $t('paymentAmount'),
		key: 'paymentAmount',
		value: (item: any) => `$${formatNumber(item.paymentAmount)}`,
		align: 'end'
	},
	{
		title: $t('remainAmount'),
		key: 'remainAmount',
		value: (item: any) => `$${formatNumber(item.remainAmount)}`,
		align: 'end'
	}
])
onMounted(() => {
	refBtn.value.click()
})
</script>

<template>
	<UtilTableServer
		:item-per-page="itemsPerPage"
		url="/api/pos_v2/payment/list"
		#default="{loading, items, pagination, handlerPagination, movePage, currentPage, onFilter}"
	>
		<v-data-table-server
			hover
			fixed-header
			density="comfortable"
			:headers
			:loading
			:items-length="pagination?.totalRecords || 0"
			:items
			:height="$vuetify.display.height - 210"
		>
			
			<template #top>
				<button
					class="d-none"
					ref="refBtn"
					@click="onFilter(filter)"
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
				<v-divider></v-divider>
			</template>
			<template #item.createdAt="{value}">
				<UtilDateView
					:date="value"
					format="DD/MM/YYYY hh:mm A"
				/>
			</template>
			<template #item.createdByProfile="{value}">
				<UtilUserCreatedByProfile :item="value"/>
			</template>
			<template #item.photoUrls="{value}">
				<div class="d-flex justify-center">
					<UtilPhotos
						:src="value"
						:height="50"
					/>
				</div>
			</template>
			<template #bottom>
				<v-divider/>
				<div class="d-flex text-body-2 align-center justify-end pa-2 ga-2 py-1">
					<dev-only>
						<div>{{ filter }}</div>
					</dev-only>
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