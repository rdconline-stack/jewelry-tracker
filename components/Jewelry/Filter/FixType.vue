<script
	setup
	lang="ts"
>
import {JewelryFilterAdvance, UtilCategoryJewelry, UtilParentCategoryJewelry, UtilSelectCustomer} from "#components";

const emit = defineEmits<{
	(e: 'filter'): void
}>();

const loading = defineModel('loading', {
	type: Boolean,
	default: false
})

const filter = defineModel<any>('filter', {
	default: {
		grade: null,
		onlyMe: false,
		status_stock: null,
		isManufacturing: true,
		materialCode: null,
		netLevel: null,
		orderNumber: null,
		search: null,
		customerGroup: null,
		customerId: null,
		categoryId: null,
		categoryIds: [],
		startDate: null,
		endDate: null,
		date_filter: null,
		orderBy: 'updated_at',
		orderDir: 'desc',
		stage: null,
	}
});

const dialog = ref(false);
const displayCategory = ref<string>();
const displayCustomer = ref<string>();
const componentType = shallowRef();
const propsAndEvents = shallowRef<any>({
	props: {},
	events: {}
});
const isSold = ref(false);
const searchType = ref<'order' | 'jewelry'>('jewelry')
const searchValue = ref(null);
const categoryLabel = ref<string | null>();


const openCategory = () => {
	componentType.value = UtilParentCategoryJewelry;
	propsAndEvents.value = {
		props: {
			title: $t('pick') + $t('category')
		},
		events: {
			close: (event: any) => {
				if (event) {
					filter.value.categoryIds = event.value
					categoryLabel.value = event.text
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true;
}
const openModel = () => {
	componentType.value = UtilCategoryJewelry;
	propsAndEvents.value = {
		props: {
			title: $t('pick') + $t('model')
		},
		events: {
			close: eventPickCategory
		}
	}
	dialog.value = true;
}
const eventPickCategory = (event: any) => {
	if (event) {
		displayCategory.value = event.title
		filter.value.categoryId = event.id;
	}
	dialog.value = false
}
const openCustomer = () => {
	componentType.value = UtilSelectCustomer;
	propsAndEvents.value = {
		props: {
			icon: 'mdi-account-search-outline',
			title: $t('pick') + $t('customer'),
			group: filter.value.customerGroup
		},
		events: {
			close: eventPickCustomer
		}
	}
	dialog.value = true;
}
const eventPickCustomer = (event: any) => {
	if (event) {
		displayCustomer.value = `${event.group}-${event.name || ''}`;
		filter.value.customerGroup = event.group;
		filter.value.customerId = event.id;
	}
	dialog.value = false
};

const clearCustomer = () => {
	displayCustomer.value = '';
	filter.value.customerGroup = null;
	filter.value.customerId = null;
}
const clearCategory = () => {
	displayCategory.value = '';
	filter.value.categoryId = null;
}

const onFilter = () => {
	filter.value.stock_status = null
	if (searchType.value === 'order') {
		filter.value.orderNumber = searchValue.value;
		filter.value.search = null
	}
	if (searchType.value === 'jewelry') {
		filter.value.search = searchValue.value;
		filter.value.orderNumber = null
	}
	if (isSold.value) {
		filter.value.stock_status = 'SOLD'
	}
	emit('filter');
}


const onAdvanceFilter = () => {
	componentType.value = JewelryFilterAdvance;
	propsAndEvents.value = {
		props: {
			filter: filter.value
		},
		events: {
			close: () => {
				dialog.value = false
			},
			filter: (event: any) => {
				Object.keys(event).forEach(key => {
					filter.value[key] = event[key];
				})
				emit('filter');
				dialog.value = false
			}
		}
	}
	dialog.value = true;
}

const clearFilter = () => {
	const defaultFilter = {
		grade: null,
		onlyMe: false,
		status_stock: null,
		isManufacturing: true,
		materialCode: null,
		netLevel: null,
		orderNumber: null,
		search: null,
		customerGroup: null,
		customerId: null,
		categoryId: null,
		categoryIds: [],
		startDate: null,
		endDate: null,
		dateFilter: null,
		orderBy: 'updated_at',
		orderDir: 'desc',
		stage: null,
	}
	Object.keys(defaultFilter).forEach((key: string) => {
		filter.value[key] = defaultFilter[key];
	})
	isSold.value = false
	
	categoryLabel.value = null
	clearCustomer();
	clearCategory();
	emit('filter');
}

</script>

<template>
	<v-sheet class="d-flex flex-row align-center overflow-x-auto ga-2 ">
		<div>
			<v-btn
				:text="$t('deepFilter')"
				variant="flat"
				color="accent"
				append-icon="mdi-table-filter"
				@click="onAdvanceFilter"
			/>
		</div>
		<v-checkbox
			density="compact"
			hide-details
			color="primary"
			v-model="isSold"
		>
			<template #label>
				<span>{{ $t('sold') }}</span>
			</template>
		</v-checkbox>
		<v-text-field
			width="250"
			:label="$t('type')"
			hide-details
			clearable
			:model-value="categoryLabel"
			@click:clear="()=> {
				filter.categoryIds = null
				categoryLabel = null
			}"
		>
			<template #append-inner>
				<v-btn
					size="small"
					variant="tonal"
					icon="mdi-arrow-right-circle"
					@click="openCategory"
				></v-btn>
			</template>
		</v-text-field>
		<v-text-field
			width="250"
			:label="$t('model')"
			hide-details
			clearable
			:model-value="displayCategory"
			@click:clear="clearCategory"
		>
			<template #append-inner>
				<v-btn
					size="small"
					variant="tonal"
					icon="mdi-arrow-right-circle"
					@click="openModel"
				></v-btn>
			</template>
		</v-text-field>
		<v-sheet width="280">
			<v-text-field
				:placeholder="$t('customer')"
				variant="outlined"
				density="comfortable"
				readonly
				hide-details
				clearable
				v-model="displayCustomer"
				@click:clear="clearCustomer"
				@click="openCustomer"
			/>
		</v-sheet>
		
		<v-sheet class="py-3">
			<UtilMultiSearch
				:width="250"
				auto-focus
				v-model:type="searchType"
				v-model:value="searchValue"
				@keydown:enter="onFilter"
			/>
		</v-sheet>
		<v-btn
			:loading
			:disabled="loading"
			variant="elevated"
			icon="mdi-magnify"
			@click="onFilter"
		></v-btn>
		<v-btn
			:disabled="loading"
			color="accent"
			variant="tonal"
			rounded
			label
			text="reset"
			append-icon="$reset"
			@click="clearFilter"
		/>
	</v-sheet>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentType"
			v-bind="propsAndEvents.props"
			v-on="propsAndEvents.events"
		/>
	
	</v-dialog>
</template>

<style scoped>

</style>