<script
	setup
	lang="ts"
>

import {InvoiceSampleDetail, SampleInvoiceChangeStatus, UtilDateRange} from "#components";

const filter = ref({
	startDate: null,
	endDate: null,
})

const {
	data,
	status,
	refresh
} = await useLazyAsyncData('sample_invoice_list', () => useSampleInvoice().list(filter.value));
const itemsPerPage = 25;
const currentPage = 1;
const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 50,
	},
	{
		title: $t('type'),
		key: 'type',
		sortable: true,
		width: 150,
	},
	{
		title: $t('status'),
		key: 'status',
		sortable: true,
		width: 150,
		align: 'center',
	},
	{
		title: $t('info'),
		key: 'metadata',
		sortable: false,
		align: 'start',
		width: 300,
	},
	{
		title: $t('customer'),
		key: 'customer',
		sortable: false,
	},
	{
		title: $t('payment'),
		key: 'payment',
		sortable: false,
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		sortable: false,
		align: 'end',
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'center',
		width: 179,
	},
	{
		title: '',
		key: 'action',
		align: 'end',
		sortable: false,
		width: 40
	}
];
const dialog = ref(false);
const component = shallowRef()
const eventAndProp = shallowRef({
	prop: {},
	event: {}
});
const onDetail = (item: any) => {
	if (item.type) {
		component.value = InvoiceSampleDetail
		eventAndProp.value = {
			prop: {
				item: item
			},
			event: {
				close: (event: any) => {
					if (event) {
						refresh()
					}
					dialog.value = false;
				}
			}
		}
		dialog.value = true;
	}
}

const onChangeStatus = (item: any) => {
	component.value = SampleInvoiceChangeStatus;
	eventAndProp.value = {
		prop: {
			item: item
		},
		event: {
			close: (event: any) => {
				if (event) {
					refresh()
				}
				dialog.value = false;
			}
		}
	}
	dialog.value = true;
}
const pickDate = (event: any) => {
	filter.value.startDate = event.start;
	filter.value.endDate = event.end;
	refresh()
}
</script>

<template>
	<div class="pa-3 d-flex flex-row align-center ga-2">
		<div>
			<v-select
				width="220"
				hide-details
				:label="$t('status')"
				clearance
			></v-select>
		</div>
		<div>
			<UtilDateRange
				@select="pickDate"
				:title="$t('createDateRange')"
			/>
		</div>
	</div>
	<div v-if="status== 'pending'">
		<UtilLoading/>
	</div>
	<div v-if="status=='success'">
		<v-data-table-virtual
			fixed-header
			:height="$vuetify.display.height - 180"
			:headers
			hover
			:items="<any[]>data.records"
		>
			<template #top>
				<v-divider/>
			</template>
			
			<template #item.index="{value}">
				{{ value }}.
			</template>
			<template #item.type="{value}">
				<v-chip
					label
					v-if="value=='jewelry'"
					size="small"
					append-icon="mdi-necklace"
					variant="flat"
					color="success"
				>
					លក់គ្រឿង
				</v-chip>
				<v-chip
					label
					v-if="value=='stone'"
					size="small"
					append-icon="mdi-diamond-stone"
					variant="flat"
					color="warning"
				>
					លក់ត្បូង
				</v-chip>
			</template>
			<template #item.status="{value, item}">
				<SampleInvoiceCurrenStatus
					v-if="value"
					:status="value"
					@pick="onChangeStatus(item)"
				/>
			</template>
			<template #item.metadata="{value}">
				<v-sheet
					class="d-flex flex-row"
					min-width="200"
					max-width="400"
				>
					<div class="d-flex flex-column ga-1 py-1">
						<span>លេខបុង៖ <b>{{ value.invoiceNumber }}</b></span>
						<div class="d-flex flex-row ga-1">
							<span>កាលបរិច្ឆេទ៖</span>
							<div>{{ value.date }}</div>
						</div>
						<div class="d-flex flex-row ga-1">
							<span>អ្នកចេញ៖</span>
							<div class="font-weight-bold text-indigo">{{ value.saleBy }}</div>
						</div>
					</div>
				</v-sheet>
			</template>
			<template #item.customer="{item}">
				<div class="d-flex flex-column align-start ">
					<div>{{ item.metadata.customer }}</div>
					<span>{{ item.metadata.phone }}</span>
				</div>
			</template>
			<template #item.payment="{item}">
				<div>{{ $t('total') }}: <b class="text-body-2 text-indigo font-weight-bold">{{
						formatCurrency(sumArray(item.items, 'total'))
					}}</b></div>
				<div>{{ $t('debit') }}: <span class="text-caption font-weight-bold text-error">{{
						formatCurrency(item.metadata.debit)
					}}</span>
				</div>
			</template>
			<template #item.createdAt="{item}">
				<div class="d-flex justify-end">
					<UtilUserCreatedByProfile
						:item="item.createdByProfile"
						:date="item.createdAt"
						:show-time-ago="true"
					/>
				</div>
			</template>
			<template #item.updatedAt="{item}">
				<div class="d-flex justify-end">
					<UtilUserCreatedByProfile
						v-if="item.updatedByProfile"
						:item="item.updatedByProfile"
						:date="item.updatedAt"
						:show-time-ago="true"
					/>
				</div>
			</template>
			<template #item.action="{item}">
				<v-btn
					@click="onDetail(item)"
					append-icon="mdi-invoice-text"
					text="លម្អិត"
					v-if="item.type"
				/>
			</template>
			<template #bottom>
				<v-divider/>
				<div class="pa-1">
					<UtilTablePagination
						v-model:items-per-page="itemsPerPage"
						v-model:current-page="currentPage"
						:pagination="data.pagination"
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
				v-bind="eventAndProp.prop"
				v-on="eventAndProp.event"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>