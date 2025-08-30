<script
	setup
	lang="ts"
>

import {JewelryProgressAssembly} from "#components";

const prop = defineProps<{
	filterProp: any
}>();
const loading = ref(false);

const items = ref<any[]>([])

const filter = ref<any>(
	{
		grade: null,
		size: null,
		stage: null,
		categoryIds: [],
		isManufacturing: true,
		search: null,
		customerGroup: null,
		customerId: null,
		materialCode: null,
		netLevel: null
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

const fetchData = async () => {
	loading.value = true;
	const {records, summary, pagination} = await useJewelry().list({
		...filterComputed.value,
		limit: itemsPerPage.value,
		page: currentPage.value,
	});
	if (records)
		items.value = records;
	if (pagination)
		paginationServer.value = pagination;
	if (summary)
		summaryServer.value = summary;
	loading.value = false;
}
const onSearch = () => {
	currentPage.value = 1
	if (!loading.value)
		fetchData()
};


const onReset = () => {
	const defaultFilter = {
		grade: null,
		size: null,
		stage: null,
		categoryIds: [],
		isManufacturing: true,
		customerGroup: null,
		customerId: null,
		search: null,
		materialCode: null,
		netLevel: null,
	}
	Object.keys(defaultFilter).forEach((key) => {
		filter.value[key] = defaultFilter[key];
	})
	onSearch()
}

const onSelected = (event: any) => {
	if (!event) return;
	// component.value = JewelryProgressFullTimeline;
	component.value = JewelryProgressAssembly;
	bindData.value = {
		prop: {item: event},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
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
				<JewelryUtilStage
					:exclude-index="[8]"
					v-model="filter.stage"
				/>
			</div>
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
			<v-sheet
				:height="$vuetify.display.height - 185"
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
						:is-finished="false"
						:jw="item"
						@selected="onSelected"
					/>
				</template>
			</v-sheet>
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