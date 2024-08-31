<script
	setup
	lang="ts"
>
import {useDebounceFn} from "@vueuse/core";
import {entryStatuses} from '~/types/utilities-filter';

const filter = inject<any>('entryFilter');

const entryLoading = useState('entryLoading', () => false);
const filterStatus = ref(entryStatuses[0].filter);
const emit = defineEmits(['search']);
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
		isClosed: false,
		categoryId: filter.value.categoryId,
		jewellerIds: null,
		search: null,
		searchBy: 'multi',
		materialCode: null,
		netLevel: null,
		weight: null,
		onlyMe: filter.value.onlyMe,
		startDate: null,
		endDate: null
	};
	filterStatus.value = entryStatuses[0].filter;
	onSearch()
}

const throttleSearch = useDebounceFn(onSearch, 1500);

onMounted(() => {
	if (useRoute().query.search) {
		filter.value.entryNumber = useRoute().query.search;
		onSearch();
	}
})

</script>

<template>
	<div class="d-flex flex-row pa-3 ga-1 align-center">
		<v-checkbox
			:class="[filter.onlyMe ? 'text-indigo': '', 'font-weight-bold']"
			color="indigo"
			v-model="filter.onlyMe"
			:label="$t('myEntry')"
			hide-details
		/>
		<v-sheet
			width="190"
			class="bg-transparent"
		>
			<v-select
				variant="outlined"
				density="comfortable"
				:label="$t('status')"
				:items="entryStatuses"
				item-value="filter"
				v-model="filterStatus"
				hide-details
				@update:modelValue="(arg) => {
                        filter = {
                            ...filter,
                            ...(arg || {})
                        }
                    }"
			>
				<template #selection="{item}">
					<v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>
					<span>&nbsp;{{ item.raw.title }}</span>
				</template>
				<template #item="{item, props}">
					<v-list-item v-bind="props">
						<template #prepend>
							<v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>
						</template>
						<template #title>
							{{ item.raw.title }}
						</template>
					</v-list-item>
				</template>
			</v-select>
		</v-sheet>
		
		<v-sheet class="bg-transparent">
			<UtilDateRange
				:width="300"
				@select="args => {
                    filter.startDate = args.start;
                    filter.endDate = args.end;
                }"
			/>
		</v-sheet>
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
		<v-sheet
			width="200"
			class="bg-transparent"
		>
			<v-text-field
				append-inner-icon="mdi-ring"
				variant="outlined"
				density="comfortable"
				
				hide-details
				:label="$t('search')+$t('jewelry')"
				@keydown.enter="onSearch('keyEnter')"
				@update:model-value="throttleSearch"
				v-model.lazy="filter.search"
			/>
		
		</v-sheet>
		<v-btn
			:disabled="entryLoading"
			variant="flat"
			color="primary"
			icon="mdi-magnify"
			:loading="entryLoading"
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