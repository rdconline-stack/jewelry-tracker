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


const filter = ref({
	status: null,
	search: null
});
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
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
		width: 200,
		align: 'center'
	},
	
	{
		title: $t('total'),
		key: 'total',
		sortable: false,
		width: 100
	},
	{
		title: $t('prepaid'),
		key: 'prePaid',
		sortable: false,
		width: 100
	},
	{
		title: $t('discount'),
		key: 'discount',
		sortable: false,
		width: 100
	},
	{
		title: $t('paid'),
		key: 'paid',
		sortable: false,
		width: 100
	},
	{
		title: $t('balance'),
		key: 'balance',
		sortable: false,
		width: 100
	},
	{
		title: $t('overdueDate'),
		key: 'overdueDate',
		sortable: false,
		width: 150
	},
	{
		title: $t('status'),
		key: 'status',
		sortable: false,
		align: 'end',
		width: 120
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
		align: 'center'
	},
	{
		key: 'action',
		width: 80,
		sortable: false
	}

]);
const itemsPerPage = ref(15)
</script>

<template>
	
	
	<UtilTableServer
		:item-per-page="itemsPerPage"
		url="/api/pos_v2/list"
		#default="{loading, items, pagination, handlerPagination, movePage, currentPage, onFilter}"
	>
		<v-data-table-server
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
					<v-responsive
						max-width="220"
						class="pt-2"
					>
						<v-select
							:label="$t('status')"
							:items="status"
							item-title="value"
							hide-details
							clearable
							v-model="filter.status"
						>
							<template #selection="{item}">
								<div
									class="d-flex flex-row justify-space-between ga-3 "
									:class="`text-${item.raw.color}`"
								>
									<span>{{ item.raw.value.toUpperCase() }}</span>
									<v-icon :icon="item.raw.icon"/>
								</div>
							</template>
							<template #item="{item, props}">
								<v-list-item
									:base-color="item.raw.color"
									v-bind="props"
									:append-icon="item.raw.icon"
									:title="item.raw.value.toUpperCase()"
								></v-list-item>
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
				</div>
				<v-divider/>
			</template>
			<template #no-data>
				<UtilEmpty :text="$t('noData') +  '!'"/>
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