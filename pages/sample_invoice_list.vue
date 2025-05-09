<script
	setup
	lang="ts"
>

import {InvoiceSampleDetail} from "#components";

const {data, status, refresh} = await useLazyAsyncData('sample_invoice_list', () => useSampleInvoice().list());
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
		align: 'center',
	}
];
const dialog = ref(false);
const component = shallowRef()
const eventAndProp = shallowRef({
	prop: {},
	event: {}
});
const onDetail = (a: any, b: any) => {
	if (b.item.type) {
		component.value = InvoiceSampleDetail
		eventAndProp.value = {
			prop: {
				item: b.item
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
</script>

<template>
	<div v-if="status== 'pending'">
		<UtilLoading/>
	</div>
	<div v-if="status=='success'">
		<v-data-table-virtual
			:height="$vuetify.display.height - 103"
			:headers
			fixed-header
			hover
			:items="data.records"
			@click:row="onDetail"
		>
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
			<template #item.status="{value}"></template>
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
							<div class="">{{ value.date }}</div>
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
				<div class="d-flex justify-center">
					<UtilUserCreatedByProfile
						:item="item.createdByProfile"
						:date="item.createdAt"
						:show-time-ago="true"
					/>
				</div>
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