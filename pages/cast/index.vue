<script
	setup
	lang="ts"
>
import {statuesWax} from '~/types/utilities-filter';
import {useDebounceFn} from "@vueuse/core";

const filter = ref<any>({
	hasComplement: false,
	startDate: null,
	endDate: null,
	dateFilter: null,
	isClosed: false,
	status: null,
	createdBy: null,
	remark: null,
	materialCode: null,
	netLevel: null,
	isJewelryFinished: false,
	search: null,
})
const filterState = useState('filterCasting');
const loading = ref<boolean>(false);
const status = statuesWax;
const refTable = ref<any>();
const colorComplement = computed(() => !!filter.value.hasComplement)
const search = () => {
	filterState.value = {...filter.value, page: 1}
	refTable.value.fetchItem();
}
const debounceSearch = useDebounceFn(search, 800);
const createWax = () => {
	navigateTo({
		name: 'cast-create'
	})
}
const routeToDetail = () => {
	navigateTo({
		name: `cast-detail`,
	})
}
const accessKey = useMenu().checkKey('cast:check_daily')


useAsyncData('materials', async () => await useMaterial().list());
useAsyncData('staffs', async () => await useStaff().list());
useAsyncData('users', async () => await useUser().list());
useAsyncData('customers', async () => await useCustomer().list());
useAsyncData('groups', async () => await useCustomer().groupList());
onMounted(() => {
	search()
})

</script>

<template>
	<div class="px-3 d-flex flex-row ga-3 align-center">
		<v-btn-group
			multiple
			border
			divided
		>
			<v-btn
				append-icon="mdi-star-four-points-circle-outline"
				:class="colorComplement ? 'bg-error' : ''"
				:text="$t('complement')"
				@click="filter.hasComplement = !filter.hasComplement"
			/>
			<v-btn
				append-icon="mdi-flag-checkered"
				:class="filter.isJewelryFinished ? 'bg-indigo' : ''"
				:text="$t('jw') + $t('finished')"
				@click="filter.isJewelryFinished = !filter.isJewelryFinished"
			/>
			<v-btn
				append-icon="mdi-check-circle-outline"
				:class="filter.isClosed ? 'bg-success' : ''"
				:text="$t('cst') + $t('closed') "
				@click="filter.isClosed = !filter.isClosed"
			/>
		</v-btn-group>
		
		<v-responsive
			max-width="220"
			class="py-3"
		>
			<v-select
				variant="outlined"
				:items="status"
				v-model="filter.status"
				hide-details
				:label="$t('status')"
				clearable
				@update:model-value="search"
			>
				<template #selection="{item}">
					<v-chip
						:color="item.raw.color"
					>
						<template #prepend>
							<v-icon
								class="px-2"
								:icon="item.raw.icon"
							/>
						</template>
						<template #append>
							{{ item.raw.title }}
						</template>
					</v-chip>
				</template>
				<template #item="{item, props}">
					<v-list-item
						v-bind="props"
						variant="text"
						:class="`text-${item.raw.color}`"
					>
						<template #prepend>
							<v-icon
								:icon="item.raw.icon"
							/>
						</template>
					</v-list-item>
				</template>
			</v-select>
		</v-responsive>
		<v-responsive
			max-width="325"
			class="py-3"
		>
			<CastUtilRangeDateType
				@selected="(startDate, endDate, filterDate) => {
					filter.startDate = startDate;
					filter.endDate = endDate;
					filter.dateFilter = filterDate
				}"
				@clear="() => {
					filter.startDate = null;
					filter.endDate = null;
					filter.dateFilter = null;
				}"
			/>
		</v-responsive>
		<v-responsive
			max-width="120"
			class="py-3"
		>
			<v-text-field
				
				density="comfortable"
				:label="$t('castNumber')"
				type="number"
				variant="outlined"
				hide-details
				v-model="filter.remark"
				@update:model-value="debounceSearch"
			></v-text-field>
		</v-responsive>
		<v-responsive
			max-width="180"
			class="py-3"
		>
			<UtilMaterialAndNetLevel
				v-model:material-code="filter.materialCode"
				v-model:net-level="filter.netLevel"
			/>
		</v-responsive>
		<v-responsive
			max-width="250"
			class="py-3"
		>
			<v-text-field
				density="comfortable"
				:label="$t('search')"
				variant="outlined"
				hide-details
				v-model="filter.search"
				@update:model-value="debounceSearch"
			></v-text-field>
		</v-responsive>
		<v-btn
			:disabled="loading"
			:loading="loading"
			icon="mdi-magnify"
			@click="search"
		/>
		
		<v-spacer></v-spacer>
		<v-btn-group
			divided
			border
		>
			<v-btn
				color="success"
				class="font-weight-bold"
				variant="tonal"
				append-icon="mdi-unfold-more-horizontal"
				v-tooltip="'ចុចដើម្បីស្វែងរកគ្រឿងក្នុងពុម្ភ'"
				:text="$t('detail')"
				@click="routeToDetail"
			/>
			<template
				v-if="accessKey"
			>
				<v-btn
					color="purple"
					class="font-weight-bold"
					variant="tonal"
					append-icon="mdi-sort-bool-ascending-variant"
					text="សង្ខេប"
					to="/cast/detail/summary"
				/>
				<v-btn
					color="warning"
					class="font-weight-bold"
					variant="tonal"
					append-icon="mdi-calendar-export"
					text="គ្រឿងតាមថ្ងៃចាក់"
					to="/cast/detail/follow"
				/>
			</template>
			<v-btn
				color="indigo"
				:text="$t('setupCast')"
				append-icon="mdi-barley"
				@click="createWax"
			/>
		</v-btn-group>
	
	</div>
	<v-divider/>
	<Cast
		ref="refTable"
		v-model="loading"
	/>
</template>

<style scoped>

</style>