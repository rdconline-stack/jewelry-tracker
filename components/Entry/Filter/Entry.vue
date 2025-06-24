<script
	setup
	lang="ts"
>
import {useDebounceFn} from "@vueuse/core";

const queryComputed = computed(() => useRoute().query);
const filter = defineModel<any>('filter', {
	default: {
		status: 'in_progress',
		onlyMe: true,
		isClosed: false,
		dateFilter: null,
		startDate: null,
		endDate: null,
		search: null,
		sortBy: null,
		dir: 'asc'
	}
});

const dateTypes = ref<any[]>([
	{
		title: 'បង្កើត',
		value: 'created_at'
	},
	{
		title: 'អាចបិទបាន',
		value: 'closable_at'
	},
	{
		title: 'បិទរួច',
		value: 'closed_at'
	},
]);
const loading = defineModel<boolean>('loading');
const emit = defineEmits<{
	(e: 'search', filter: any): void;
}>();
const keyEnter = ref<boolean>(false);
const onSearch = (event: string | 'keyEnter' | 'button' | 'debounce' = 'debounce') => {
	if (keyEnter.value === true) {
		return;
	}
	if (event === 'keyEnter') {
		keyEnter.value = true;
		emit('search', filter.value);
		setTimeout(() => keyEnter.value = false, 1600);
		return;
	}
	emit('search', filter.value);
}

const throttleSearch = useDebounceFn(onSearch, 1500);


watch(
	() => queryComputed.value,
	() => {
		filter.value = {
			...filter.value,
			...queryComputed.value,
		};
		setTimeout(() => {
			emit('search', filter.value);
		}, 200)
	}
)

onMounted(() => {
	filter.value = {
		...filter.value,
		...queryComputed.value,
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
		/>
		<v-sheet
			width="220"
		>
			<EntryUtilStatus
				v-model:status="filter.status"
				@update:status="onSearch"
			/>
		</v-sheet>
		<v-sheet width="180">
			<v-select
				:label="$t('dateType')"
				variant="outlined"
				hide-details
				density="comfortable"
				clearable
				:items="dateTypes"
				v-model="filter.dateFilter"
			></v-select>
		</v-sheet>
		<UtilDateRange
			:disabled="!filter.dateFilter"
			:width="350"
			@select="args => {
                    filter.startDate = args.start;
                    filter.endDate = args.end;
                }"
		/>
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
		
		<v-btn
			:disabled="loading"
			variant="flat"
			color="primary"
			icon="mdi-magnify"
			:loading="loading"
			@click="onSearch('button')"
		></v-btn>
	
	</div>
</template>

<style scoped>

</style>