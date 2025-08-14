<script
	setup
	lang="ts"
>
import type {Pagination} from "~/types/pagination";
import {InvoiceSaleDetail} from "#components";

const prop = withDefaults(defineProps<{
	mode?: 'normal' | 'incentive' | 'payment'
	height?: number;
}>(), {
	mode: 'normal',
	height: 165
});

const selected = defineModel<any[]>('selected', {
	default: []
});
const isAdvance = ref<boolean>(false);

const filter = defineModel<any>('filter-model', {
	default: {
		isIncentive: false,
		invoiceNumber: null,
		isPaid: true,
		startDate: null,
		endDate: null,
		search: null,
	}
});

const headersComputed = computed<any>(() => {
	const headers = [
		{
			index: 1,
			title: $t('index'),
			key: 'index',
			sortable: false,
			width: 20
		},
		{
			index: 2,
			title: $t('invoiceNumber'),
			key: 'invoiceNumber',
			sortable: false,
			width: 135,
			fixed: isAdvance.value,
		},
		{
			index: 3,
			title: $t('customer'),
			key: 'customerId',
			sortable: false,
			align: 'center',
			maxWidth: 150,
		},
		{
			index: 4,
			title: $t('createdAt'),
			key: 'createdByProfile',
			sortable: false,
			align: 'center',
			width: 180,
		},
		{
			index: 5,
			title: $t('updatedAt'),
			key: 'updatedByProfile',
			sortable: false,
			align: 'center',
			width: 180,
		},
		{
			index: 6,
			title: $t('quantity') + $t('jw'),
			key: 'jewelryCount',
			sortable: false,
			align: 'center',
		}, {
			index: 7,
			title: $t('total'),
			key: 'totalCost',
			sortable: false,
			align: 'start',
			width: 80,
			value: (item: any) => formatCurrency(item.totalCost),
		},
		{
			index: 8,
			title: $t('discount'),
			key: 'totalDiscount',
			sortable: false,
			align: 'end',
			width: 89,
			value: (item: any) => formatCurrency(item.totalDiscount),
		},
		{
			index: 9,
			title: $t('weightCost'),
			key: 'weightCost',
			sortable: false,
			align: 'end',
			width: 89,
			value: (item: any) => formatCurrency(item.weightCost),
		},
		{
			index: 10,
			title: $t('servicePrice'),
			key: 'service',
			sortable: false,
			align: 'center',
			children: [
				{
					title: $t('labor'),
					key: 'laborCost',
					sortable: false,
					align: 'start',
					width: 65,
					value: (item: any) => formatCurrency(item.laborCost),
				},
				{
					title: $t('setting'),
					key: 'settingCost',
					sortable: false,
					align: 'center',
					width: 65,
					value: (item: any) => formatCurrency(item.settingCost),
				},
				{
					title: $t('chrome'),
					key: 'chromeCost',
					sortable: false,
					align: 'end',
					width: 65,
					value: (item: any) => formatCurrency(item.chromeCost),
				}
			]
		},
		
		{
			index: 11,
			title: 'Payment',
			key: 'payment',
			sortable: false,
			align: 'center',
			width: 100,
			children: [
				{
					title: 'Bank',
					key: 'totalBankPayment',
					sortable: false,
					align: 'center',
					width: 70,
					value: (item: any) => formatCurrency(item.totalBankPayment),
				},
				{
					title: 'Cash',
					key: 'totalCashPayment',
					sortable: false,
					align: 'center',
					width: 70,
					value: (item: any) => formatCurrency(item.totalCashPayment),
				}
			]
		},
		{
			index: 12,
			title: $t('indebted'),
			key: 'remainPayment',
			sortable: false,
			align: 'end',
			width: 89,
			value: (item: any) => formatCurrency(item.remainPayment),
		},
		{
			index: 6,
			title: '..',
			key: 'action',
			sortable: false,
			align: 'end',
		}
	];
	if (isAdvance.value) {
		return headers;
	} else {
		if (prop.mode === 'normal') {
		}
		if (prop.mode === 'incentive') {
			return headers.filter((item) => ![5, 11].includes(item.index));
		}
		if (prop.mode === 'payment') {
			return headers.filter((item) => ![5, 10].includes(item.index));
		}
		return headers.filter((item) => ![5, 11].includes(item.index));
	}
})

const viewDateRange = ref('')

const dialog = ref(false);
const component = shallowRef();
const bindDataEvent = shallowRef({
	event: {},
	prop: {}
})

const serverItems = ref<any[]>([]);
const itemsPerPage = ref(15);
const currentPage = ref(1);
const serverPagination = ref<Pagination>();
const summaryServer = ref()
const loading = ref(false);

const validateAction = (obj: { id: string | number }, additionCondition = false): boolean => {
	const idExist = selected.value.some(item => item.id === obj.id);
	return idExist || additionCondition;
}

const onFetchData = async () => {
	loading.value = true;
	try {
		const {records, summary, pagination} = await useSale().invoiceList({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value
		});
		if (records) serverItems.value = records;
		if (pagination) serverPagination.value = pagination;
		if (summary) summaryServer.value = summary;
	} catch (error) {
		console.error('Failed to fetch invoice data:', error);
	} finally {
		loading.value = false;
	}
}
const onFilter = () => {
	currentPage.value = 1
	if (!loading.value) onFetchData()
};
const eventDateRange = (event: any) => {
	filter.value.startDate = event.start
	filter.value.endDate = event.end;
	onFilter()
}
const rowClass = (row: any) => {
	return row.item.isDeleted ? {
		class: 'bg-red-lighten-5'
	} : ''
}
const rowSelected = (a: any, b: any) => {
	component.value = InvoiceSaleDetail
	bindDataEvent.value = {
		prop: {
			invoice: b.item,
			variant: 'select',
			isSelected: validateAction(b.item, !!(b.item.isDeleted || b.item.remainPayment != 0 || b.item.icNumber)),
		},
		event: {
			close: () => {
				dialog.value = false;
			},
			select: (item: any) => {
				if (item) {
					selected.value.push({...item})
				}
				dialog.value = false
			}
		}
	}
	if (b.item.invoiceNumber)
		dialog.value = true;
}

onMounted(() => {
	onFetchData()
})

</script>

<template>
	<v-data-table-virtual
		density="compact"
		:height="$vuetify.display.height - (height ?? 0)"
		fixed-footer
		fixed-header
		class="text-body-2"
		hover
		:headers="headersComputed"
		v-model:loading="loading"
		v-model:items="serverItems"
		@click:row="rowSelected"
		:row-props="rowClass"
	>
		<template #loading>
			<UtilLoading
				color="warning"
			/>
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
		<template #header.invoiceNumber="{column}">
			<v-icon
				size="small"
				icon="mdi-book"
			/>
			<b>{{ column.title }}</b>
		</template>
		<template #item.invoiceNumber="{value,item}">
			<v-hover #default="{isHovering, props}">
				<v-badge
					offset-x="15"
					offset-y="-5"
					floating
					color="error"
					:content="$t('deleted')"
					:model-value="item.isDeleted"
				>
					<div class="d-flex flex-column text-high-emphasis align-start ga-1">
						<div
							class="text-primary"
							:class="{
                                'font-weight-bold text-decoration-underline cursor-help': isHovering,
                                'text-error text-decoration-line-through': item.isDeleted
							}"
							
							v-bind="props"
						>{{ value }}
						</div>
						<div
							v-if="item.referenceOrderNumber"
							class="text-caption"
						>Ref:
							<v-chip
								size="small"
								:text="item.referenceOrderNumber"
							/>
						</div>
						<v-chip
							variant="flat"
							label
							color="success"
							size="small"
							prepend-icon="mdi-label-percent"
							text="ទូទាត់ភាគរយរួច"
							v-if="mode == 'incentive' && item.icNumber"
						/>
					</div>
				</v-badge>
			</v-hover>
		</template>
		<template #header.customerId="{column}">
			<v-icon
				icon="mdi-account-heart"
				class="mr-1"
			/>
			<span>{{ column.title }}</span>
		</template>
		<template #item.customerId="{value}">
			<LogicCustomer
				:id="value"
				#default="{group, customerName, phone, color}"
			>
				<div class="text-high-emphasis ga-1 d-flex flex-column  py-1 align-start text-body-2">
					<div class="d-flex flex-row justify-start"><b
						:class="`text-${color}`"
						v-if="mode!=='incentive'"
					>{{ group }}-</b><span class="text-start">{{
							customerName
						}}</span></div>
					<div class="text-medium-emphasis text-caption">{{ phone }}</div>
				</div>
			</LogicCustomer>
		</template>
		<template #item.createdByProfile="{value, item}">
			<UtilUserCreatedByProfile
				size="small"
				:item="value"
				:date="item.createdAt"
				show-time-ago
			/>
		</template>
		<template #item.updatedByProfile="{value, item}">
			<UtilUserCreatedByProfile
				size="small"
				:item="value"
				:date="item.updatedAt"
				show-time-ago
			/>
		</template>
		<template #header.jewelryCount="{column}">
			<span class="text-primary font-weight-bold">{{ column.title }}</span>
		</template>
		<template #item.totalCost="{value}">
			<span class="font-weight-bold text-primary">{{ value }}</span>
		</template>
		<template #item.remainPayment="{value,item}">
			<span
				:class="{'text-error font-weight-bold':item.remainPayment > 0||item.remainPayment < 0}"
			>{{ value }}</span>
		</template>
		<template #item.jewelryCount="{value}">
			<v-chip
				variant="flat"
				color="primary"
			>x{{ value }}
			</v-chip>
		</template>
		<template #item.laborCost="{value}">
			<span :class="{'font-weight-bold text-accent':mode=='incentive'}">{{ value }}</span>
		</template>
		<template #header.action="{column}">
		</template>
		<template #item.action="{item}">
			<v-checkbox
				density="compact"
				hide-details
				:model-value="validateAction(item)"
			/>
		</template>
		
		<template #top>
			<div class="d-flex flex-row align-center pa-2 ga-2">
				<slot
					name="filter"
					:eventFilter="onFilter"
				></slot>
				<div>
					<v-checkbox
						:label="$t('paid')"
						density="compact"
						hide-details
						v-model="filter.isPaid"
					/>
				</div>
				<div>
					<UtilDateRange
						title="កាលបរិច្ឆេទបង្កើត"
						v-model:view="viewDateRange"
						@select="eventDateRange"
					/>
				</div>
				<div>
					<v-text-field
						placeholder="លេខវក្កយបត្រ"
						:label="$t('search')"
						min-width="180"
						hide-details
						append-inner-icon="$search"
						v-model="filter.invoiceNumber"
						@keydown.enter="onFilter()"
					/>
				</div>
				<div>
					<v-btn
						:loading
						icon="$search"
						@click="onFilter()"
					/>
				</div>
				<v-spacer/>
				<v-switch
					label="លម្អិត"
					density="compact"
					color="accent"
					inset
					v-model="isAdvance"
					hide-details
				/>
			</div>
			<v-divider/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="d-flex flex-row justify-space-between align-center pb-1">
				<v-spacer/>
				<UtilTablePagination
					deep
					v-model:current-page="currentPage"
					v-model:itemsPerPage="itemsPerPage"
					:pagination="serverPagination"
					@updated="onFetchData"
				/>
			</div>
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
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