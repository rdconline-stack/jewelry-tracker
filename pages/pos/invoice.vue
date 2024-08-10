<script setup lang="ts">

import type {Invoice} from "~/types/pos";
import type { Header } from "~/types/type";

const {back} = useRouter();
const serverItems = ref<Invoice[]>();
const itemsPerPage = ref<number>(15);
const loading = ref(false);
const statusMap = useState<any>('invoiceStatusMap');
const headers = ref<Header[]>([
	{
		sortable: false,
		title: $t('index'),
		key: 'index',
		width: 20
	},
	{
		sortable: false,
		title: $t('status'),
		key: 'status'
	},
	{
		sortable: false,
		title: $t('invoiceNumber'),
		key: 'number'
	},
	{
		sortable: false,
		title: $t('customer'),
		key: 'customerId',
		align: 'center'
	},
	
	{
		sortable: false,
		title: $t('createdAt'),
		key: 'createdAt',
	},
	{
		sortable: false,
		title: $t('createdBy'),
		key: 'createdByProfile',
		fixed: true
	},
	{
		sortable: false,
		title: $t('discount'),
		key: 'discount',
		align: 'end',
		value: (e: Invoice) => {
			return '$ ' + e.discount;
		}
	},
	{
		sortable: false,
		title: $t('prePaid'),
		key: 'prePaid',
		align: 'end',
		value: (e: Invoice) => {
			return '$ ' + e.prePaid;
		}
	},
	{
		sortable: false,
		title: $t('total'),
		key: 'total',
		align: 'end',
		value: (e: Invoice) => {
			return '$ ' + e.total;
		}
	}
]);
const filter = ref<any>({})
const fetchItem = async () => {
	loading.value = true;
	const data = await usePOS().listInvoice(filter.value);
	if (data) {
		serverItems.value = data;
	}
	loading.value = false;
}
const detailInvoice = (a: any, b: any) => {
	console.log('a', a)
	navigateTo({
		name: 'pos-invoice-id',
		params: {
			id: b.item.id
		}
	})
	console.log('b', b.item.id)
};
const onFilter = (event: any) => {
	filter.value = event;
	fetchItem()
}
onBeforeMount(()=>{
	usePOS().statusInvoice();
})
onMounted(async ()=>{
	await fetchItem();
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				prepend-icon="mdi-arrow-left-circle"
				rounded
				color="indigo"
				variant="tonal"
				class="font-weight-bold"
				:text="$t('return')"
				@click="back"
			/>
		</template>
	</v-toolbar>
	<v-data-table-server
		:headers
		hover
		color="indigo"
		v-model:items-per-page="itemsPerPage"
		:height="$vuetify.display.height -225"
		:items="serverItems"
		:loading
		:items-length="serverItems?.length || 0"
		@click:row="detailInvoice"
		:items-per-page-text="$t('itemsPerPageText')"
	>
		<template #top>
			<InvoiceFilter
				@filter="onFilter"
			/>
			<v-divider></v-divider>
		</template>
		<template #no-data>
			<UtilEmpty />
		</template>
		<template #loading>
			<v-skeleton-loader type="list-item-two-line@2"></v-skeleton-loader>
		</template>
		<template #item.status="{value}">
			<v-chip
				variant="flat"
				:color="statusMap[value].color"
				class="font text-uppercase"
				label
				:prepend-icon="statusMap[value].icon"
				:text="value"
			/>
		</template>
		<template #item.customerId="{value}">
			<div class="d-flex align-center justify-center">
				<LogicCustomer :id="value" #default="{group, customerName, color, phone}">
					<v-card
						density="compact"
						class="border-dashed pa-2 d-flex flex-column"
						border
						elevation="0"
						max-width="230"
						min-width="200"
						min-height="45"
					>
						<div class="text-body-2 text-start">
							<b :class="`text-${color}`">{{ group }}</b>
							<span> - {{ customerName }}</span>
						</div>
						<span class="text-caption text-start text-indigo-accent-4 font-weight-bold">{{ phone }}</span>
					</v-card>
				</LogicCustomer>
			</div>
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				format="DD/MM/YYYY hh:mm A"
				:date="value"
				:show-day="true"
			/>
		</template>
		<template #item.createdByProfile="{value}">
			<UtilUserCreatedByProfile
				v-if="value"
				:item="value"
			/>
		</template>
		<template #item.total="{value}">
			<strong>{{value}}</strong>
		</template>
	</v-data-table-server>
</template>

<style scoped>

</style>