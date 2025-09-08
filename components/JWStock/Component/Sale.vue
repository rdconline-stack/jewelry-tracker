<script
	setup
	lang="ts"
>
const prop = defineProps<{
	filterProp: any;
}>();
const filter = ref({
	orderBy: 'updated_at',
	orderDir: 'desc',
	grade: null,
	size: null,
	categoryIds: [],
	isManufacturing: true,
	customerGroup: null,
	customerId: null,
	materialCode: null,
	netLevel: null,
	startDate: null,
	endDate: null,
	dateFilter: 'updated_at',
	search: null,
})
const filterComputed = computed(() => {
	return {
		...filter.value,
		...prop.filterProp
	};
});

const paginationServer = ref();
const summaryServer = ref();
const itemsPerPage = ref(15);
const currentPage = ref(1);

const component = shallowRef();
const bindData = shallowRef({
	event: {},
	prop: {}
});
const dialog = ref(false);
const isFullscreen = ref(false);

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
	}, {
		title: $t('assigned') + $t('seller'),
		key: 'action',
		sortable: false,
		align: 'end',
	}
];
const items = ref<any[]>([])

const loading = ref(false);
const viewDate = ref();

const fetchData = async () => {
	loading.value = true;
	const {records, summary, pagination, sellers} = await useJewelry().list({
		...filterComputed.value,
		limit: itemsPerPage.value,
		page: currentPage.value,
	});
	if (records) items.value = records.map(rc => {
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
		orderBy: 'updated_at',
		orderDir: 'desc',
		grade: null,
		size: null,
		categoryIds: [],
		isManufacturing: true,
		customerGroup: null,
		customerId: null,
		materialCode: null,
		netLevel: null,
		startDate: null,
		endDate: null,
		dateFilter: 'updated_at',
		search: null,
	}
	Object.keys(defaultFilter).forEach((key) => {
		filter.value[key] = defaultFilter[key];
	})
	viewDate.value = ''
	onSearch()
}
const updateDateRange = (event: any) => {
	if (event) {
		filter.value.startDate = dateFilter(event?.start);
		filter.value.endDate = dateFilter(event?.end);
	}
	onSearch()
}
onMounted(() => {
	fetchData()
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
				<div>
					<UtilDateRange
						show-days
						valid-after-today
						v-model:view="viewDate"
						@select="updateDateRange"
					/>
				</div>
				<!--				<div-->
				<!--				>-->
				<!--					<v-select-->
				<!--						min-width="200"-->
				<!--						:items="sellers"-->
				<!--						hide-details-->
				<!--						multiple-->
				<!--						item-title="fullName"-->
				<!--						chips-->
				<!--						closable-chips-->
				<!--						item-value="userId"-->
				<!--						clearable-->
				<!--						:label="$t('seller')"-->
				<!--						v-model="filter.sellerIds"-->
				<!--						@update:model-value="onSearch"-->
				<!--					>-->
				<!--						<template #item="{props,item}">-->
				<!--							<v-list-item v-bind="props">-->
				<!--								<template #prepend>-->
				<!--									<v-avatar-->
				<!--										size="50"-->
				<!--										icon="mdi-account"-->
				<!--										variant="tonal"-->
				<!--										:image="useImageUrl(item.raw.avatarUrl,100,100)"-->
				<!--									/>-->
				<!--								</template>-->
				<!--								<template #title>-->
				<!--									<span class="text-body-1">{{ item.raw.fullName }}</span>-->
				<!--								</template>-->
				<!--							</v-list-item>-->
				<!--						</template>-->
				<!--					-->
				<!--					</v-select>-->
				<!--				-->
				<!--				</div>-->
				<v-spacer/>
				<div>
				</div>
			</div>
			<v-divider/>
			
			<v-data-table-virtual
				fixed-header
				hover
				:height="$vuetify.display.height - 250"
				:items
				:loading
				:headers
			>
				<template #loading>
					<UtilLoading/>
				</template>
				<template #no-data>
					<UtilEmpty/>
				</template>
				<template #item.updatedByProfile="{value, item}">
					<UtilUserCreatedByProfile
						:item="value"
						:date="item.updatedAt"
						show-time-ago
					/>
				</template>
				<template #item.avatarUrl="{value}">
					<UtilImgWithHover
						height="80"
						:src="value"
						:init-size="180"
						cover
					/>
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
						<div class="text-primary font-weight-bold">{{ value }}</div>
					</div>
				</template>
				<template #item.action="{item}">
					<HelpJsonObj :obj="item"/>
				</template>
				<template #bottom>
					<v-divider/>
					<div class="pa-1 d-flex flex-row align-center">
						<div
							
							class="d-flex flex-row align-center"
							v-if="summaryServer"
						>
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
				</template>
			</v-data-table-virtual>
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