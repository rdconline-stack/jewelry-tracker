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
	customerGroup: null,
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

const groups = useState<any[]>('customerGroups', () => {
	return []
});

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
	const obj = b.item ?? {};
	if (!validate(b.item)) emit('pick', {
		custom: false,
		avatarUrl: obj.avatarUrl,
		jewelryCode: obj.code,

		code: obj.code,

		materialCode: obj.materialCode,
		netLevel: obj.netLevel,
		materialAskRate: 0,
		weight: obj.updatedWeight,
		weightNet: null,
		weightPrice: null,

		shellWeight: obj.updatedWeight,
		laborCost: 0,
		chromeCost: 0,
		settingCost: 0,
		stones: [],

		metaData: {
			...obj
		},
	})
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
					<v-select
						min-width="100"
						:items="groups"
						item-title="code"
						item-value="code"
						hide-selected
						hide-details
						clearable
						:label="$t('group')"
						v-model="filter.customerGroup"
					>
						<template #selection="{item}">
							<div
								class="text-body-2"
								:class="`font-weight-bold text-${item.raw.color}`"
							>{{ item.title }}
							</div>
						</template>
						<template #item="{props, item}">

							<v-hover #default="{props:hover, isHovering}">
								<v-list-item v-bind="{...props, ...hover}">
									<template #title>
										<div
											class="text-body-2"
											:class="[`text-${item.raw.color}`, {'font-weight-bold  text-decoration-underline': isHovering}]"
										>{{ item.title }}
										</div>
									</template>
								</v-list-item>
							</v-hover>
						</template>
					</v-select>
				</div>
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
				<v-badge
					color="transparent"
					:model-value="item.invoiceNumbers.length > 0"
				>
					<template #default>
						<v-card
							border
							class="pa-1 d-flex flex-column align-start text-caption"
						>
							<div>NO៖ <span class="text-high-emphasis">{{ item.orderNumber }}</span></div>
							<div>កម្ម៉ង់៖ <span class="text-high-emphasis font-weight-bold">
								{{ useDateFormat(item.orderDate, 'DD/MM/YY') }}
							</span>
							</div>
							<div>បញ្ចប់៖
								<span class="text-high-emphasis font-weight-bold">{{
										useDateFormat(item.updatedAt, 'DD/MM/YY')
									}}</span></div>

						</v-card>
					</template>
					<template #badge>
						<v-chip
							prepend-icon="mdi-arrow-u-left-top"
							variant="flat"
							color="accent"
							size="x-small"
							:text="item.invoiceNumbers.length"
						/>
					</template>
				</v-badge>
			</div>
		</template>
		<template #item.customer="{item}">
			<div class="d-flex flex-row justify-center">
				<LogicCustomer
					:id="item.customerId"
					#="{group, customerName,color, phone}"
				>
					<v-card
						min-width="170"
						max-width="170"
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
			<div class="d-flex flex-row ga-2  align-center">
				<pre>{{ $t('weight') }}:</pre>
				<v-chip
					color="success"
					label
					variant="elevated"
				>{{ formatNum(summary?.totalWeight) }}
				</v-chip>
				<v-spacer></v-spacer>
				<UtilTablePagination
					deep
					:loading
					:pagination
					v-model:items-per-page="itemsPerPage"
					v-model:current-page="currentPage"
					@updated="fetchData"
				/>
			</div>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>