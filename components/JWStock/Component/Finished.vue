<script
	setup
	lang="ts"
>

import {JWStockAssignSeller} from "#components";

const prop = defineProps<{
	filterProp: any
}>();
const loading = ref(false);

const items = ref<any[]>([])

const isGrid = ref(false)
const filter = ref<any>(
	{
		grade: null,
		size: null,
		categoryIds: [],
		isManufacturing: true,
		search: null,
		customerGroup: null,
		customerId: null,
		materialCode: null,
		netLevel: null,
		hasSeller: null,
		stockStatus: 'BOOKED;RETURN',
		sellerIds: [],
		orderBy: 'updated_at',
		orderDir: 'desc',
	}
)
const paginationServer = ref();
const summaryServer = ref();
const itemsPerPage = ref(15);
const currentPage = ref(1);
const filterComputed = computed(() => {
	return {
		...filter.value,
		...prop.filterProp
	};
});

const component = shallowRef();
const bindData = shallowRef({
	event: {},
	prop: {}
});
const dialog = ref(false);
const isFullscreen = ref(false);

const hasSellerFilter = ref('all');
const isReturn = ref(false);

const sellers = ref<any[]>([]);
const gradeMap = useState<any>('jewelryGradeMap', () => {
	return {}
});

const materialMap = useState<any>('materialMap', () => {
	return {}
});

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 30,
	},
	{
		title: $t('date'),
		key: 'updatedByProfile',
		align: 'center',
		sortable: false,
		width: 150
	}, {
		title: $t('photo'),
		key: 'avatarUrl',
		align: 'center',
		sortable: false,
		width: 150
	},
	{
		title: $t('info') + $t('jw'),
		key: 'info',
		sortable: false,
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
	},
	{
		title: $t('weight') + $t('finished'),
		key: 'updatedWeight',
		align: 'end',
		sortable: false,
		value: (item: any) => formatNum(item.updatedWeight),
		width: 120
	},
	{
		title: $t('assigned') + $t('seller'),
		key: 'sellers',
		sortable: false,
		align: 'end',
	}
]
const fetchData = async () => {
	loading.value = true;
	const {records: serverRecords, summary, pagination, sellers} = await useJewelry().list({
		...filterComputed.value,
		limit: itemsPerPage.value,
		page: currentPage.value,
	});
	items.value = (serverRecords || []).map(rc => {
		return {
			...rc,
			sellers: (sellers || []).filter(s => s.jewelryId == rc.id)
		}
	});
	if (pagination) {
		paginationServer.value = pagination;
	}
	if (summary) {
		summaryServer.value = summary;
	}
	loading.value = false;
}
const onSearch = () => {
	currentPage.value = 1
	if (!loading.value) {
		fetchData()
	}
	
	
};
const onReset = () => {
	const defaultFilter = {
		grade: null,
		size: null,
		categoryIds: [],
		isManufacturing: true,
		search: null,
		customerGroup: null,
		customerId: null,
		materialCode: null,
		netLevel: null,
		hasSeller: null,
		stockStatus: 'BOOKED;RETURN',
		sellerIds: [],
		orderBy: 'updated_at',
		orderDir: 'desc',
	}
	Object.keys(defaultFilter).forEach((key) => {
		filter.value[key] = defaultFilter[key];
	})
	isReturn.value = false;
	onSearch()
	
	
}
const onSelected = (event: any) => {
	if (!event) return;
	// component.value = JewelryProgressFullTimeline;
	component.value = JWStockAssignSeller;
	bindData.value = {
		prop: {item: event},
		event: {
			close: (event: any) => {
				if (event) fetchData()
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
const clickRow = (a, b: any) => {
	onSelected(b.item)
}
const fetchSeller = async () => {
	const data = await useJewelry().listSeller()
	if (data) sellers.value = data
}
const updateHasSeller = () => {
	if (hasSellerFilter.value == 'all') filter.value.hasSeller = null
	else filter.value.hasSeller = hasSellerFilter.value;
	if (hasSellerFilter.value === false) filter.value.sellerIds = []
	onSearch();
}
const updateReturnFilter = () => {
	if (isReturn.value) filter.value.stockStatus = 'RETURN'
	else filter.value.stockStatus = 'BOOKED;RETURN';
	onSearch();
}
onMounted(() => {
	fetchData();
	fetchSeller()
})
</script>

<template>
	<div class="d-flex flex-row ga-2 text-body-2">
		<v-sheet
			min-width="350"
			width="350"
			class="fill-height h-100 pa-2"
		>
			<div class="d-flex justify-center font-weight-bold">ច្រោះទិន្នន័យ</div>
			<v-divider class="ma-2 mb-4"/>
			
			<!--<editor-fold desc="grade & size">-->
			<div class="d-flex flex-row justify-space-between ga-2">
				<div>
					<JewelryUtilGradeSelect
						v-model="filter.grade"
						@update:model-value="onSearch"
					/>
				</div>
				<JewelryUtilSize
					v-model="filter.size"
					@keyup:enter="onSearch"
				/>
			</div>
			<!--</editor-fold>-->
			<div>
				<JewelryUtilCategorySelect
					v-model="filter.categoryIds"
					@update:model-value="onSearch"
				/>
			</div>
			<div>
				<CustomerUtilSelect
					v-model:group="filter.customerGroup"
					v-model:customer-id="filter.customerId"
				/>
			</div>
			<div>
				<JewelryUtilMaterialSelect
					v-model:code="filter.materialCode"
					v-model:level="filter.netLevel"
					@keydown:enter="onSearch"
				/>
			</div>
			<div>
				<v-text-field
					autofocus
					:label="$t('search')"
					append-inner-icon="$search"
					v-model="filter.search"
					@keydown.enter="onSearch"
				/>
			</div>
			<v-btn
				:loading
				height="50"
				block
				append-icon="$search"
				@click="onSearch"
			>Search
			</v-btn>
			<div class="pt-2">
				<v-btn
					color="accent"
					variant="tonal"
					height="50"
					block
					text="reset"
					append-icon="$restart"
					@click="onReset"
				>
				</v-btn>
			</div>
		</v-sheet>
		<div class="flex-fill bg-white">
			<div class="pa-2 d-flex flex-row align-center ga-2">
				
				<v-btn-toggle
					v-model="hasSellerFilter"
					divided
					border
					mandatory
					@update:model-value="updateHasSeller"
				>
					<v-btn value="all">ទាំងអស់</v-btn>
					<v-btn :value="false">មិនទាន់កំណត់</v-btn>
					<v-btn :value="true">កំណត់រួច</v-btn>
				</v-btn-toggle>
				<div
					v-if="hasSellerFilter"
				>
					<v-select
						min-width="200"
						:items="sellers"
						hide-details
						multiple
						item-title="fullName"
						chips
						closable-chips
						item-value="userId"
						clearable
						:label="$t('seller')"
						v-model="filter.sellerIds"
						@update:model-value="onSearch"
					>
						<template #item="{props,item}">
							<v-list-item v-bind="props">
								<template #prepend>
									<v-avatar
										size="50"
										icon="mdi-account"
										variant="tonal"
										:image="useImageUrl(item.raw.avatarUrl,100,100)"
									/>
								</template>
								<template #title>
									<span class="text-body-1">{{ item.raw.fullName }}</span>
								</template>
							</v-list-item>
						</template>
					
					</v-select>
				
				</div>
				<v-spacer/>
				<div>
					<v-checkbox
						hide-details
						density="comfortable"
						class="text-body-2"
						v-model="isReturn"
						@update:model-value="updateReturnFilter"
					>
						<template #label>
							<span class="text-body-2">{{ $t('returned') }}</span>
						</template>
					</v-checkbox>
				</div>
				<v-btn-toggle
					border
					mandatory
					divided
					v-model="isGrid"
				>
					<v-btn
						color="primary"
						:value="true"
						icon="mdi-view-module"
					/>
					<v-btn
						color="accent"
						:value="false"
						icon="mdi-list-box-outline"
					/>
				</v-btn-toggle>
			</div>
			<v-divider/>
			<v-sheet
				v-if="isGrid"
				:height="$vuetify.display.height - 250"
				class="d-flex flex-row flex-wrap align-content-start pa-2 ga-1 overflow-y-auto"
			>
				<div
					class="flex-fill fill-height"
					v-if="loading"
				>
					<UtilLoading/>
				</div>
				<div
					class="flex-fill "
					v-else-if="items.length == 0"
				>
					<UtilEmpty/>
				</div>
				<template v-else-if="items.length>0">
					<JWStockCartItem
						v-for="item in items"
						:jw="item"
						:is-finished="true"
						@selected="onSelected"
					/>
				</template>
			</v-sheet>
			<v-data-table-virtual
				v-else
				fixed-header
				hover
				:height="$vuetify.display.height - 250"
				:items
				:loading
				:headers
				@click:row="clickRow"
			>
				<template #loading>
					<UtilLoading/>
				</template>
				<template #no-data>
					<UtilEmpty/>
				</template>
				<template #item.updatedByProfile="{value, item}">
					<UtilUserCreatedByProfile
						v-if="!item.finishedAt"
						:item="value"
						:date="item.updatedAt"
						show-time-ago
					/>
					<UtilUserCreatedByProfile
						v-if="item.finishedAt"
						:item="item.finishedByProfile"
						:date="item.finishedAt"
						show-time-ago
					/>
				</template>
				<template #item.avatarUrl="{value}">
					<v-card
						width="120"
						height="80"
					>
						<v-img
							max-height="80px"
							:src="useImageUrl(value, 140, 140)"
							:lazy-src="useImageUrl(value, 20, 20)"
						>
							<template v-slot:placeholder>
								<div class="d-flex align-center justify-center fill-height">
									<v-progress-circular
										color="grey-lighten-4"
										indeterminate
									></v-progress-circular>
								</div>
							</template>
						</v-img>
					</v-card>
				</template>
				<template #item.customerId="{value}">
					<LogicCustomer
						:id="value"
						#default="{group,customerName, color, phone}"
					>
						<div><b :class="`text-${color}`">{{ group }}</b>-<span>{{ customerName }}</span></div>
						<div class="text-caption">{{ phone }}</div>
					</LogicCustomer>
				</template>
				
				<template #item.info="{item}">
					<div class="d-flex flex-column align-start ga-1">
						<v-badge
							floating
							inline
							:content="item.grade"
							:color="gradeMap[item.grade]?.color"
						>
							<div class="font-weight-bold">{{ item.code }}</div>
						</v-badge>
						<div class="d-flex flex-row align-center ga-1">
							<v-chip
								label
								size="small"
								variant="elevated"
								elevation="4"
								:color="materialMap[item.materialCode]?.color"
							>{{ item.materialCode }}-{{ Math.ceil(item.netLevel) }}%
							</v-chip>
							<div>ទំហំ៖ {{ item.size }}</div>
						</div>
						<LogicJewelryCategory
							:id="item.categoryId"
							#="{description}"
						>
							<span class="text-caption text-primary font-weight-thin">{{ description }}</span>
						</LogicJewelryCategory>
					</div>
				</template>
				<template #item.sellers="{value}">
					<div class="d-flex justify-end">
						<JewelryUtilSellerAssign
							:model-value="value"
							type="mid"
						/>
					</div>
				</template>
				<template #item.updatedWeight="{value,item}">
					<div class="d-flex flex-column align-end">
						<JewelryUtilSignReturnWeight v-if="item.stockStatus=== 'RETURN'"/>
						<div class="text-primary font-weight-bold">{{ value }}</div>
					</div>
				
				</template>
				<template #item.action="{item}">
					<HelpJsonObj :obj="item"/>
				</template>
			</v-data-table-virtual>
			<v-divider/>
			<div class="pa-1 d-flex flex-row align-center">
				<div class="d-flex flex-row align-center">
					ទម្ងន់សរុប៖ <b class="text-body-1 font-weight-bold pl-2">{{
						formatNum(summaryServer?.totalUpdatedWeight)
					}}</b> <span class="px-2">≈</span>
					<v-badge
						floating
						content="សុទ្ធ"
					>
						<div
							class="text-accent"
						>{{ formatNum(summaryServer?.totalNetUpdatedWeight) }}
						</div>
					</v-badge>
				</div>
				<v-spacer/>
				<UtilTablePagination
					deep
					:pagination="paginationServer"
					:loading
					v-model:items-per-page="itemsPerPage"
					v-model:current-page="currentPage"
					@updated="fetchData"
				/>
			</div>
		</div>
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
		:transition="false"
		v-model:fullscreen="isFullscreen"
	>
		<component
			:is="component"
			v-bind="bindData.prop"
			v-on="bindData.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>