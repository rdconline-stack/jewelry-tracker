<script
	setup
	lang="ts"
>
import {IncentiveFormCreate} from "#components";
import type {Pagination} from "~/types/pagination";

const showAdvance = ref(false);
const statues = ref([
	{
		title: 'រង់ចាំ',
		value: 'pending'
	},
	{
		title: 'ទូទាត់រូច',
		value: 'approved'
	},
	{
		title: 'បានលុប',
		value: 'deleted'
	}
])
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


const filter = ref({
	status: null,
	search: null,
	customerGroup: null,
})
const items = ref<any[]>([])

const loading = ref(false);
const itemsPerPage = ref(15);
const currentPage = ref(1);
const paginationServer = ref<Pagination>();
const summaryServer = ref<any>();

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

const dialog = ref(false);
const isFullScreen = ref(false);
const component = shallowRef();
const bindDataEvent = shallowRef({
	prop: {},
	event: {}
});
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
const groups = useState<any[]>('customerGroups', () => {
	return []
});
onMounted(() => {
	useCustomer().groupList(true, true)
	onFetchData();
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
	>
		<template #top>
			<div class="pa-2 d-flex flex-row align-center ga-1">
				<div>
					<v-btn-toggle
						v-model="filter.status"
						border
						divided
						@update:model-value="onFilter"
					>
						<v-btn
							v-for="status in statues"
							:value="status.value"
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
						:items="groups"
						v-model="filter.customerGroup"
						@update:model-value="onFilter"
					></v-select>
				</div>
				<div>
					<v-text-field
						:label="$t('search')"
						hide-details
						width="220"
						append-inner-icon="$search"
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
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty
				:height="$vuetify.display.height - 243"
				:text="$t('noData')"
			/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="pb-1 d-flex flex-row align-center">
				<div>{{ filter }}</div>
				<v-spacer/>
				<UtilTablePagination
					deep
					v-model:loading="loading"
					:pagination="paginationServer"
					v-model:current-page="currentPage"
					v-model:items-per-page="itemsPerPage"
				/>
			</div>
		</template>
		
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.icNumber="{value, item}">
			<div class="d-flex flex-column ga-0 py-1">
				<div class="text-primary font-weight-bold">{{ value }}</div>
				<div>{{ item.status }}</div>
			</div>
		</template>
		<template #item.customerGroup="{value}">
			<div class="font-weight-bold">{{ value }}</div>
		</template>
		<template #item.totalLaborCost="{value}">
			<div class="font-weight-bold text-accent">
				{{ value }}
			</div>
		</template>
		<template #item.percentIncentive="{value}">
			<v-chip
				color="primary"
				variant="elevated"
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
					v-if="item.deletedAt || item.approvedAt"
					:item="item.status=== 'deleted' ? item.deletedByProfile: item.updatedByProfile"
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