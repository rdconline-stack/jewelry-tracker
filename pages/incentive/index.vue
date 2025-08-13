<script
	setup
	lang="ts"
>
import {IncentiveFormCreate, IncentiveFormDetail} from "#components";
import type {Pagination} from "~/types/pagination";

const showAdvance = ref(true);
const statues = ref([
	{
		title: 'រង់ចាំ',
		color: 'blue-grey',
		icon: 'mdi-clock-time-ten-outline',
		value: 'pending'
	},
	{
		title: 'ទូទាត់រូច',
		color: 'success',
		icon: 'mdi-checkbox-marked-circle-outline',
		value: 'approved'
	},
	{
		title: 'បានលុប',
		color: 'error',
		icon: 'mdi-delete-variant',
		value: 'deleted'
	}
]);
const statusMap = useState('incentiveMap', () => {
	return {}
})
const groups = useState<any[]>('customerGroups', () => {
	return []
});
const headers = computed<any>(() => {
	const defaultHeader = [
		{
			title: $t('index'),
			key: 'index',
			sortable: false,
			width: 20
		},
		{
			title: $t('entryNumber'),
			key: 'icNumber',
			sortable: false,
		},
		{
			title: $t('group'),
			key: 'customerGroup',
			sortable: false,
		},
		{
			title: $t('totalAmount'),
			key: 'totalAmount',
			sortable: false,
			value: (item: any) => formatCurrency(item.totalAmount),
		},
		{
			title: $t('total') + $t('laborCost'),
			key: 'totalLaborCost',
			sortable: false,
			align: 'end',
			value: (item: any) => formatCurrency(item.totalLaborCost),
		},
		{
			title: $t('total') + 'បំរែបំរួលឈ្នួល',
			key: 'totalAdditionalLaborCost',
			sortable: false,
			align: 'end',
			value: (item: any) => item.totalAdditionalLaborCost ? formatCurrency(item.totalAdditionalLaborCost) : undefined,
		},
		{
			title: $t('percent'),
			key: 'percentIncentive',
			sortable: false,
			align: 'end',
			value: (item: any) => Math.ceil(item.percentIncentive) + '%',
			width: 35
		},
		{
			title: $t('totalIncentiveAmount'),
			key: 'totalIncentiveAmount',
			sortable: false,
			align: 'end',
			value: (item: any) => formatCurrency(item.totalIncentiveAmount, 'standard', 2),
			width: 180
		},
		{
			title: $t('createdAt'),
			key: 'createdAt',
			align: 'center',
			sortable: false,
		},
		{
			title: $t('updatedAt'),
			key: 'updatedAt',
			align: 'center',
			sortable: false,
			width: 250
		},
		{
			title: '',
			key: 'action',
			align: 'end',
			sortable: false,
			width: 50
		}
	];
	if (!showAdvance.value) {
		return defaultHeader.filter((header: any) => !['updatedAt'].includes(header.key))
	}
	return defaultHeader
})

const viewDateRange = ref('')
const filter = ref({
	status: null,
	search: null,
	customerGroup: null,
	startDate: null,
	endDate: null,
})

const items = ref<any[]>([])
const loading = ref(false);

const itemsPerPage = ref(15);
const currentPage = ref(1);
const paginationServer = ref<Pagination>();
const summaryServer = ref<any>();
const dialog = ref(false);

const isFullScreen = ref(false);

const component = shallowRef();
const bindDataEvent = shallowRef({
	prop: {},
	event: {}
});

const onFetchData = async () => {
	loading.value = true;
	try {
		const {summary, records, pagination} = await useSale().listIncentive({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value,
		});
		if (summary) summaryServer.value = summary;
		if (records) items.value = records;
		if (pagination) paginationServer.value = pagination;
	} catch (err) {
		console.error(err);
	} finally {
		loading.value = false;
	}
}
const onFormCreate = (group: any) => {
	component.value = IncentiveFormCreate;
	isFullScreen.value = true;
	bindDataEvent.value = {
		prop: {
			group: group,
		},
		event: {
			close: (response: any) => {
				if (response) {
					resetFilter()
				}
				dialog.value = false;
			}
		}
	}
	if (group)
		dialog.value = true
}
const onFilter = () => {
	currentPage.value = 1;
	if (!loading.value)
		onFetchData()
}
const eventDateRange = (event: any) => {
	filter.value.startDate = event.start
	filter.value.endDate = event.end;
	onFilter()
}
const resetFilter = () => {
	const defaultFilter = {
		status: null,
		search: null,
		customerGroup: null,
		startDate: null,
		endDate: null,
	}
	Object.keys(defaultFilter).forEach(key => {
		filter.value[key] = defaultFilter[key];
	});
	viewDateRange.value = ''
	onFilter()
}

const rowSelected = (a: any, b: any) => {
	component.value = IncentiveFormDetail;
	bindDataEvent.value = {
		prop: {
			item: b.item
		},
		event: {
			close: (response: any) => {
				if (response) {
					onFetchData()
				}
				dialog.value = false;
			}
		}
	}
	isFullScreen.value = false;
	if (b.item)
		dialog.value = true
}

onMounted(() => {
	useCustomer().groupList(true, true)
	onFetchData();
	statues.value.forEach((item: any) => {
		statusMap.value[item.value] = item
	})
})

</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-icon
				icon="mdi-percent-circle-outline"
				class="ml-2"
			/>
			<div class="pl-2 text-body-2">{{ $t('table') + $t('incentive') }}</div>
		</template>
		<template #append>
			<v-menu location="bottom">
				<template #activator="{props}">
					<v-btn
						v-if="useMenu().checkKey('incentive:created')"
						v-bind="props"
						variant="flat"
						append-icon="mdi-loupe"
						:text="$t('create')"
					/>
				</template>
				<v-list
					class="ma-0 pa-0"
				>
					<template v-for="group in groups">
						<v-list-item
							@click="onFormCreate(group)"
							class="text-body-2"
						>
							{{ group.code }}
						</v-list-item>
					</template>
				</v-list>
			</v-menu>
		</template>
	</v-toolbar>
	<v-data-table-virtual
		fixed-header
		density="comfortable"
		hover
		:loading
		:headers
		v-model:items="items"
		:height="$vuetify.display.height - 210"
		@click:row="rowSelected"
	>
		<template #top>
			<div class="pa-2 d-flex flex-row align-center ga-1">
				<div>
					<v-btn-toggle
						v-model="filter.status"
						border
						divided
						:disabled="loading"
						@update:model-value="onFilter"
					>
						<v-btn
							v-for="status in statues"
							:value="status.value"
							:append-icon="status.icon"
							:color="status.color"
						>{{ status.title }}
						</v-btn>
					</v-btn-toggle>
				</div>
				<div>
					<v-select
						:label="$t('customerGroup')"
						min-width="180"
						hide-details
						item-title="code"
						item-value="code"
						clearable
						:items="groups"
						v-model="filter.customerGroup"
						@update:model-value="onFilter"
					></v-select>
				</div>
				<div class="pl-3">
					<UtilDateRange
						title="កាលបរិច្ឆេទបង្កើត"
						v-model:view="viewDateRange"
						@select="eventDateRange"
					/>
				</div>
				<div>
					<v-text-field
						:label="$t('search')"
						hide-details
						width="220"
						append-inner-icon="$search"
						clearable
						v-model="filter.search"
						@keydown.enter="onFilter"
					/>
				</div>
				<div>
					<v-btn
						icon="$search"
						:loading
						@click="onFilter"
					/>
				</div>
				<div class="pl-4">
					<v-btn
						color="accent"
						variant="text"
						icon="mdi-restart"
						@click="resetFilter"
					/>
				</div>
				<v-spacer/>
				<v-switch
					density="comfortable"
					hide-details
					label="បង្ហាញលម្អិត"
					v-model="showAdvance"
				/>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty
				image="/png/empty-data.png"
				:height="500"
				:title="$t('noData') + '!'"
				color="primary"
				text="សូមត្រួតពិនិត្យម្តងទៀត!"
			/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="pb-1 d-flex flex-row align-center">
				<v-spacer/>
				<UtilTablePagination
					deep
					v-model:loading="loading"
					:pagination="paginationServer"
					v-model:current-page="currentPage"
					v-model:items-per-page="itemsPerPage"
					@updated="onFetchData"
				/>
			</div>
		</template>
		
		<template #loading>
			<UtilLoading :height="460"/>
		</template>
		<template #item.icNumber="{value, item}">
			<div class="d-flex flex-column ga-0 py-1">
				<div class="text-primary font-weight-bold">{{ value }}</div>
				<div>
					<v-chip
						size="small"
						variant="flat"
						:color="statusMap[item.status]?.color"
						:append-icon="statusMap[item.status]?.icon"
					>{{ statusMap[item.status].title }}
					</v-chip>
				</div>
			</div>
		</template>
		<template #item.customerGroup="{value}">
			<div class="font-weight-bold">{{ value }}</div>
		</template>
		<template #item.totalLaborCost="{value}">
			<div class="font-weight-bold text-primary">
				{{ value }}
			</div>
		</template>
		<template #item.totalAdditionalLaborCost="{value}">
			<div class="text-error">
				{{ value }}
			</div>
		</template>
		<template #item.percentIncentive="{value, item}">
			<v-chip
				color="primary"
				:variant="item.percentIncentive !== 10 ? 'text': 'elevated'"
			>{{ value }}
			</v-chip>
		</template>
		<template #item.totalIncentiveAmount="{value, item}">
			<div
				:class="{
					'text-success font-weight-bold': item.status === 'approved',
					'text-error font-weight-bold': item.status === 'deleted',
				}"
			>{{ value }}
			</div>
		</template>
		<template #item.createdAt="{value, item}">
			<div class="d-flex flex-row justify-center">
				<UtilUserCreatedByProfile
					width="210"
					:item="item.createdByProfile"
					:date="value"
					show-time-ago
				/>
			</div>
		</template>
		<template #item.updatedAt="{value, item}">
			<div class="d-flex flex-row justify-center">
				<UtilUserCreatedByProfile
					v-if="item.status != 'pending'"
					:item="item.updatedByProfile"
					:date="value"
					show-time-ago
				/>
			</div>
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
		v-model:fullscreen="isFullScreen"
		transition="false"
	>
		<component
			:is="component"
			v-bind="bindDataEvent.prop"
			v-on="bindDataEvent.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>