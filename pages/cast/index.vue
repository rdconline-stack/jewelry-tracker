<script
	setup
	lang="ts"
>
import {statuesWax} from '~/types/utilities-filter';
import {useDebounceFn} from "@vueuse/core";


const filter = ref<any>({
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
useAsyncData('materials', async () => await useMaterial().list());
useAsyncData('staffs', async () => await useStaff().list());
useAsyncData('customers', async () => await useCustomer().list());
useAsyncData('groups', async () => await useCustomer().groupList());


</script>

<template>
	<div class="px-3 d-flex flex-row ga-3 align-center">
		<v-responsive
			min-width="80"
			max-width="105"
		>
			<v-checkbox
				hide-details
				v-model="filter.isClosed"
				color="success"
				:class="filter.isClosed ? 'text-success':''"
				@update:model-value="search"
			>
				<template #append>
					<div>
						<span>{{ $t('checked') }}</span>
						<v-icon icon="mdi-check-decagram"/>
					</div>
				</template>
			</v-checkbox>
		</v-responsive>
		<v-responsive
			min-width="80"
			max-width="180"
		>
			<v-checkbox
				hide-details
				v-model="filter.isJewelryFinished"
				color="indigo-accent-4"
				:class="{'text-indigo-accent-4 font-weight-bold': filter.isJewelryFinished}"
				@update:model-value="search"
			>
				<template #label>
					<span>{{ $t('jw') + $t('finished') }}</span>
					<v-icon icon="mdi-progress-check"/>
				</template>
			</v-checkbox>
		</v-responsive>
		<v-responsive
			max-width="220"
			class="py-3"
		>
			<v-select
				prepend-inner-icon="mdi-file-tree"
				variant="outlined"
				:label="$t('status')"
				:items="status"
				v-model="filter.status"
				hide-details
				density="comfortable"
				clearable
				@update:model-value="search"
			>
				<template #selection="{item}">
					<v-chip
						variant="text"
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
				:text="$t('detail')"
				@click="routeToDetail"
			/>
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