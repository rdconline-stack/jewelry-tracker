<script
	setup
	lang="ts"
>
import {useDebounceFn} from "@vueuse/core";

const filter = defineModel<any>('filter', {
	default: {
		status: null,
		onlyMe: false,
		isClosed: false,
		jewellerIds: null,
		materialCode: null,
		netLevel: null,
		weight: null,
		dateFilter: null,
		startDate: null,
		endDate: null,
		search: null,
		orderNumber: null
	}
});

const isExpand = ref(false);

const loading = defineModel<boolean>('loading', {
	default: false
});
const emit = defineEmits<{
	(e: 'search', filter: any): void;
}>();
const dateTypes = ref<any[]>([
	{
		title: 'បង្កើត',
		value: 'created_at'
	},
	{
		title: 'បិទរួច',
		value: 'closed_at'
	},
	{
		title: 'ថ្ងៃទទួល',
		value: 'updated_at'
	},
]);
const keyEnter = ref<boolean>(false);
const typeSearch = ref<'order' | 'jewelry'>('jewelry');
const searchValue = ref(null);
const onSearch = (event: string | 'keyEnter' | 'button' | 'debounce' = 'debounce') => {
	if (keyEnter.value === true) {
		return;
	}
	if (typeSearch.value === 'order') {
		filter.value.orderNumber = searchValue.value;
		filter.value.search = null
	}
	if (typeSearch.value === 'jewelry') {
		filter.value.search = searchValue.value;
		filter.value.orderNumber = null
	}
	if (event === 'keyEnter') {
		keyEnter.value = true;
		emit('search', filter.value);
		setTimeout(() => keyEnter.value = false, 1600);
		return;
	}
	emit('search', filter.value);
}
const onReset = () => {
	searchValue.value = null
	filter.value = {
		entryNumber: null,
		status: null,
		onlyMe: false,
		dateFilter: null,
		jewellerIds: null,
		search: null,
		searchBy: 'multi',
		materialCode: null,
		netLevel: null,
		weight: null,
		startDate: null,
		endDate: null,
		orderNumber: null,
	};
	onSearch()
}

const throttleSearch = useDebounceFn(onSearch, 1500);
const route = useRoute();
const {query} = useRoute()
watch(
	() => route.query,
	query => {
		filter.value = {
			...filter.value,
			...query,
		};
		onSearch();
	}
);
onMounted(() => {
	filter.value = {
		...filter.value,
		...query,
	};
	onSearch();
})
</script>

<template>
	<div class="d-flex flex-row pa-2 ga-2 align-center">
		<v-checkbox
			color="indigo"
			v-model="filter.onlyMe"
			:label="$t('myEntry')"
			hide-details
		>
			<template #label>
				<b>{{ $t('myEntry') }}</b>
			</template>
		</v-checkbox>
		<v-sheet
			min-width="220"
		>
			<EntryUtilDetailStatus
				type="toggle"
				v-model:status="filter.status"
				@update:status="onSearch('button')"
			/>
		</v-sheet>
		<v-btn
			variant="text"
			:icon="isExpand ? 'mdi-chevron-left' :'mdi-chevron-right'"
			@click="isExpand = !isExpand"
		></v-btn>
		<template v-if="isExpand">
			<v-sheet width="150">
				<v-select
					:label="$t('dateType')"
					variant="outlined"
					hide-details
					density="comfortable"
					hide-spin-buttons
					hide-selected
					clearable
					:menu="false"
					:items="dateTypes"
					v-model="filter.dateFilter"
				></v-select>
			</v-sheet>
			<UtilDateRange
				:disabled="!filter.dateFilter"
				:width="330"
				@select="args => {
                    filter.startDate = args.start;
                    filter.endDate = args.end;
                }"
			/>
			<v-sheet
				width="310"
				class="bg-transparent"
			>
				<UtilPickStaff
					variant="multi"
					:label="$t('jeweller')"
					@selected="arg => {
                        filter.jewellerIds = arg;
                    }"
					@clear="() => {
                        filter.jewellerIds = null;
                    }"
				/>
			</v-sheet>
			<v-sheet
				width="180"
				class="bg-transparent"
			>
				<UtilMaterialAndNetLevel
					:show-weight="false"
					:label="$t('material')"
					v-model:net-level="filter.netLevel"
					v-model:material-code="filter.materialCode"
				/>
			</v-sheet>
		</template>
		<v-sheet
			width="190"
			class="bg-transparent"
		>
			<v-text-field
				append-inner-icon="mdi-symbol"
				variant="solo-inverted"
				density="comfortable"
				:placeholder="$t('entryNumber')"
				hide-details
				class="text-body-2"
				clearable
				@keydown.enter="onSearch('keyEnter')"
				@update:model-value="throttleSearch"
				v-model.lazy="filter.entryNumber"
			/>
		
		</v-sheet>
		
		<v-sheet
			width="220"
			class="bg-transparent"
		>
			<!--			<v-text-field-->
			<!--				append-inner-icon="mdi-ring"-->
			<!--				variant="outlined"-->
			<!--				density="comfortable"-->
			<!--				-->
			<!--				hide-details-->
			<!--				:label="$t('search')+$t('jewelry')"-->
			<!--				@keydown.enter="onSearch('keyEnter')"-->
			<!--				@update:model-value="throttleSearch"-->
			<!--				v-model.lazy="filter.search"-->
			<!--			 />-->
			<UtilMultiSearch
				@keydown:enter="onSearch('keyEnter')"
				@update:value="throttleSearch"
				v-model:type="typeSearch"
				v-model:value="searchValue"
			/>
		</v-sheet>
		<v-btn
			:disabled="loading"
			variant="flat"
			color="primary"
			icon="mdi-magnify"
			:loading
			@click="onSearch('button')"
		></v-btn>
		<v-btn
			icon="mdi-refresh"
			variant="text"
			color="warning"
			@click="onReset"
		></v-btn>
	
	</div>
</template>

<style scoped>

</style>