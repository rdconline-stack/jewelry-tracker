<script
	setup
	lang="ts"
>
import {useDebounceFn} from "@vueuse/core";

const filter = ref<any>({
	onlyMe: null,
	isClosed: false,
	categoryId: null,
	jewellerIds: null,
	searchBy: 'multi',
	materialCode: null,
	netLevel: null,
	weight: null,
	dateFilter: null,
	startDate: null,
	endDate: null,
	search: null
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
const onReset = () => {
	filter.value = {
		status: null,
		onlyMe: filter.value.onlyMe,
		dateFilter: null,
		isClosed: false,
		categoryId: filter.value.categoryId,
		jewellerIds: null,
		search: null,
		searchBy: 'multi',
		materialCode: null,
		netLevel: null,
		weight: null,
		startDate: null,
		endDate: null
	};
	onSearch()
}

const throttleSearch = useDebounceFn(onSearch, 1500);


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
			width="190"
		>
			<EntryUtilStatus
				v-model:status="filter.status"
			/>
			<!--			<v-select-->
			<!--				variant="outlined"-->
			<!--				density="comfortable"-->
			<!--				:label="$t('status')"-->
			<!--				:items="entryStatuses"-->
			<!--				item-value="filter"-->
			<!--				v-model="filterStatus"-->
			<!--				hide-details-->
			<!--				@update:modelValue="(arg) => {-->
			<!--                        filter = {-->
			<!--                            ...filter,-->
			<!--                            ...(arg || {})-->
			<!--                        }-->
			<!--                    }"-->
			<!--			>-->
			<!--				<template #selection="{item}">-->
			<!--					<v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>-->
			<!--					<span>&nbsp;{{ item.raw.title }}</span>-->
			<!--				</template>-->
			<!--				<template #item="{item, props}">-->
			<!--					<v-list-item v-bind="props">-->
			<!--						<template #prepend>-->
			<!--							<v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>-->
			<!--						</template>-->
			<!--						<template #title>-->
			<!--							{{ item.raw.title }}-->
			<!--						</template>-->
			<!--					</v-list-item>-->
			<!--				</template>-->
			<!--			</v-select>-->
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
		<v-btn
			icon="mdi-refresh"
			variant="tonal"
			color="warning"
			@click="onReset"
		></v-btn>
	
	</div>
</template>

<style scoped>

</style>