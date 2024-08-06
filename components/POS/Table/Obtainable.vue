<script setup lang="ts">
import type {Header} from "~/types/type";
import type {Product} from "~/types/inventory";
import type {Pagination} from "~/types/pagination";
import {type CartItem, colorQuantity} from "~/types/pos";
const filter = ref<any>()
const loading = ref(false);
const itemPerPage = ref(15);
const serverItems = ref<Product[]>();
const serverPagination = ref<Pagination>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		value: (element: Product) => element.index + '.',
		width: 20
	},
	{
		title: $t('info'),
		key: 'code',
		sortable: false,
		width: 200
	},
	{
		title: $t('remark'),
		key: 'description',
		sortable: false,
		align: 'start',
	},
	{
		title: $t('photo'),
		key: 'avatarUrl',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('quantity'),
		key: 'quantity',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('weight'),
		key: 'weight',
		sortable: false,
		align: 'end'
	},
	{
		title: '',
		key: 'action',
		sortable: false,
		align: 'end'
	}
])
// <!--<editor-fold desc="next update later">-->
// const headers = ref<Header[]>([
// 	{
// 		title: $t('index'),
// 		key: 'index',
// 		sortable: false,
// 		width: 20
// 	},
// 	{
// 			title: $t('resource'),
// 			key: 'resource',
// 			sortable: false,
// 			width: 60
// 		},
// 		{
// 			title: $t('customer'),
// 			key: 'customer',
// 			sortable: false,
// 			align: 'center',
// 			width: 220
// 		},
// 		{
// 			title: $t('jewelryInfo'),
// 			key: 'jewelry',
// 			sortable: false,
// 			minWidth: '120'
// 		},
// 		{
// 			title: $t('laborCost'),
// 			key: 'laborCost',
// 			sortable: false,
// 			align: 'center',
// 			value: (element: ObtainableItem) => '$'+ element.laborCost
// 		},
// 		{
// 			title: $t('unitDetail'),
// 			key: 'info',
// 			sortable: false,
// 			align: 'end'
// 		},
// 		{
// 			title: '',
// 			key: 'action',
// 			sortable: false,
// 			align: 'end'
// 		}
// 	])
// 		<!--</editor-fold>-->

const fetchItem = async () => {
	loading.value = true;
	const {records, pagination} = await usePOS().list(filter.value);
	if (records) {
		serverItems.value = records;
	}
	if (pagination) {
		serverPagination.value = pagination;
	}
	loading.value = false;
};

onMounted(async () => {
	await useInventory().category();
	await fetchItem()
})
</script>

<template>
	<v-data-table-server
		v-model:items-per-page="itemPerPage"
		:headers
		:loading
		:items="serverItems"
		:items-length="serverItems?.length || 0"
		:items-per-page-text="$t('itemsPerPageText')"
		:height="$vuetify.display.height - 185"
		hover
	>
		<template #top>
			<div class="d-flex flex-row align-center">
				<v-responsive max-width="220" class="pa-3">
					<v-text-field
						:label="$t('search')"
						variant="outlined"
						density="comfortable"
						hide-details
					></v-text-field>
				</v-responsive>
				<v-btn
					:loading
					:disabled="loading"
					icon="mdi-magnify"
					@click="fetchItem"
				></v-btn>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #loading>
			<v-skeleton-loader
				type="list-item-two-line@2"
			/>
		</template>
		<template #item.avatarUrl="{value}">
			<div class="d-flex flex-row justify-center align-center">
				<UtilImage
					v-if="value"
					:width="80"
					:height="80"
					:src="value"
					:border="false"
					:dialog="true"
				/>
			</div>
		</template>
		<template #item.code="{item}">
			<div class="d-flex flex-column ga-1">
				<div>
					<v-chip label size="small" v-if="item.code">{{ item.code }}</v-chip>
				</div>
				<div>
					<InventoryUtilCategory
						:id="<number>item.categoryId"
						#default="{title}"
					>
						<b>{{ title }}-</b>
					</InventoryUtilCategory>
					<span>{{ item.title }}</span>
				</div>
			</div>
		</template>
		<template #item.quantity="{value}">
			<v-chip
				class="font-weight-bold"
				:color="colorQuantity(value)"
			>
				x {{ value }}
			</v-chip>
		</template>
		<template #item.weight="{item}">
			<div class="d-flex flex-column align-end">
				<POSUtilUnit :item/>
			</div>
		</template>
		<template #item.description="{value}">
			<UtilNoteView
				:width="200"
				:note="value"
			/>
		</template>
		<template #item.action="{item}">
			<slot name="action" :item="item"/>
		</template>
		<!--<editor-fold desc="Need later after version">-->
		<!--		<template #item.resource="{value}">-->
		<!--			<v-chip-->
		<!--				variant="tonal"-->
		<!--				size="small"-->
		<!--				class="font-weight-bold"-->
		<!--				:color="resourceColor(value)"-->
		<!--			>{{value}}</v-chip>-->
		<!--		</template>-->
		<!--		<template #item.customer="{value, item}">-->
		<!--			<div class="py-1 d-flex justify-center align-start">-->
		<!--				<POSUtilCustomer-->
		<!--					:customer-id="item.customerId"-->
		<!--					:customer="value"-->
		<!--				/>-->
		<!--			</div>-->
		<!--		</template>-->
		<!--		<template #item.jewelry="{item}">-->
		<!--			<POSUtilJWInfo-->
		<!--				:item-->
		<!--			/>-->
		<!--		</template>-->
		<!--		<template #item.info="{item}">-->
		<!--			<POSUtilUnit-->
		<!--				:item-->
		<!--			/>-->
		<!--		</template>-->
		<!--		<template #item.action="{item}">-->
		<!--			<slot name="action" :item="item" />-->
		<!--		</template>-->
		<!--</editor-fold>-->
	</v-data-table-server>
</template>

<style scoped>

</style>