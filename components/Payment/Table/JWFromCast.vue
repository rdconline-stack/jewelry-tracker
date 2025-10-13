<script
	setup
	lang="ts"
>

import formatNetWeight from "~/utils/format-net-weight";

const props = defineProps<{
	resetData: any,
}>()
const carts = defineModel('carts', {
	default: []
})
const emit = defineEmits<{
	(e: 'pick', item: any): void
}>();
const filter = ref<any>({
	orderBy: 'updated_at',
	orderDir: 'desc',
	materialCode: null,
	netLevel: null,
	search: null
});
const loading = ref(false);
const items = ref<any[]>([]);
const pagination = ref();
const summary = ref()
const itemsPerPage = ref(15);
const currentPage = ref(1)

const fetchData = async () => {
	try {
		loading.value = true;
		const {records, pagination: paginationResponse, summary: summaryResponse} = await usePOS().listJWFromCast({
			limit: itemsPerPage.value,
			page: currentPage.value,
			...filter.value,
		})
		if (records) items.value = records;
		if (paginationResponse) pagination.value = paginationResponse;
		if (summaryResponse) summary.value = summaryResponse;

	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
}
const onFilter = () => {
	currentPage.value = 1;
	if (!loading.value) fetchData()
}

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
	},
	{
		title: $t('order'),
		key: 'order',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('customer'),
		key: 'customer',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('jw'),
		key: 'jw',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('weightPrice'),
		key: 'weight',
		sortable: false,
		align: 'center'
	},

];
const materialMap = useState<any>('materialMap', () => {
	return {}
});

const validate = (item: any) => {
	return Boolean(Array.from(carts.value ?? []).find(c => item.code === c.jewelryCode));
}
const clickRows = (a, b) => {
	if (!validate(b.item)) emit('pick', b.item)
}
const rowClass = (row: any) => {
	return validate(row.item) ? {
		class: 'bg-indigo-lighten-5'
	} : ''
}
watch(() => props.resetData, (newValue, oldValue) => {
	if (newValue !== oldValue) {
		onFilter()
	}
})
onMounted(() => {
	fetchData();
})
</script>

<template>
	<v-data-table-virtual
		fixed-header
		density="compact"
		hover
		:items
		:loading
		:headers
		:height="$vuetify.display.height-167"
		:row-props="rowClass"
		@click:row=" clickRows"
	>
		<template #top>
			<div class="d-flex flex-row ga-2 pb-2 pt-0 pl-0">
				<div>
					<JewelryUtilMaterialSelect
						hide-details
						v-model:code="filter.materialCode"
						v-model:level="filter.netLevel"
					/>
				</div>
				<div>
					<v-text-field
						min-width="200"
						:label="$t('search')"
						append-inner-icon="$search"
						hide-details
						v-model="filter.search"
						@keydown.enter="onFilter"
					/>
				</div>
				<div>
					<v-btn
						icon="$search"
						@click="onFilter"
					/>
				</div>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>

		<template #item.order={item}>
			<div class="d-flex justify-center">
				<v-card
					border
					class="pa-1 d-flex flex-column align-start text-caption"
				>
					<div>NO៖ <span class="text-high-emphasis">{{ item.orderNumber }}</span></div>
					<div>កម្ម៉ង់៖ <span class="text-high-emphasis font-weight-bold">{{
							useDateFormat(item.orderDate, 'DD/M	M/YY')
						}}</span></div>
					<div>បញ្ចប់៖ <span class="text-high-emphasis font-weight-bold">{{
							useDateFormat(item.updatedAt, 'DD/MM/YY')
						}}</span></div>

				</v-card>
			</div>
		</template>
		<template #item.customer="{item}">
			<div class="d-flex flex-row justify-center">
				<LogicCustomer
					:id="item.customerId"
					#="{group, customerName,color, phone}"
				>
					<v-card
						min-width="180"
						max-width="180"
						:color
						variant="tonal"
						class="d-flex flex-row align-center justify-space-between pa-1"
					>
						<div
							class="d-flex flex-column align-start "
						>
							<div>{{ group }}</div>
							<div class="text-black font-weight-bold">{{ customerName }}</div>
							<div class="text-black text-caption">{{ phone }}</div>
						</div>
						<div>
							<v-avatar
								variant="text"
								size="40"
							></v-avatar>
						</div>
					</v-card>
				</LogicCustomer>
			</div>
		</template>
		<template #item.jw={item}>
			<div class="d-flex flex-row justify-center">
				<UtilJewelryInformation
					:dialog-image="false"
					:width="300"
					:item
					hide-weight
					:show-material="false"
				/>
			</div>
		</template>
		<template #item.weight="{item}">
			<div class="d-flex flex-column  align-end">
				<div
					class="d-flex flex-row ga-2 align-center"
				>
					<pre class="text-caption">{{ $t('laborPrice') }}:</pre>
					<v-chip
						size="small"
						:variant="item.estimatedLaborCost> 0 ? 'elevated' : 'text'"
						:color="item.estimatedLaborCost > 0? 'success': ''"
					>{{ formatCurrency(item.estimatedLaborCost, 'standard', 1) }}
					</v-chip>
				</div>
				<div class="font-weight-bold">
					{{ materialMap[item.materialCode].title }}
				</div>
				<div class="d-flex flex-row align-center">
					<span>{{ formatNum(item.updatedWeight) }}</span>
					<span class="px-1">x</span>
					<v-chip
						variant="elevated"
						label
						size="small"
						:color="materialMap[item.materialCode]?.color"
					>
						{{ Math.ceil(item.netLevel) }}%
					</v-chip>
					<span class="px-1">=</span>
					<v-sheet
						min-width="40"
						class="text-accent text-end font-weight-bold pr-1 rounded"
					>{{ formatNetWeight(item.updatedWeight, item.netLevel) }}
					</v-sheet>
				</div>
			</div>
		</template>
		<template #bottom>
			<v-divider/>
			<UtilTablePagination
				deep
				:loading
				:pagination
				v-model:items-per-page="itemsPerPage"
				v-model:current-page="currentPage"
				@updated="fetchData"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>