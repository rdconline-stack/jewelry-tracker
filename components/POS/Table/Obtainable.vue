<script setup lang="ts">
import {type ObtainableItem, resourceColor} from "~/types/pos";
import type {Header} from "~/types/type";

const filter = ref<any>()
const loading = ref(false);
const itemPerPage = ref(15);
const serverItems = ref<ObtainableItem[]>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('resource'),
		key: 'resource',
		sortable: false,
		width: 60
	},
	{
		title: $t('customer'),
		key: 'customer',
		sortable: false,
		align: 'center',
		width: 220
	},
	{
		title: $t('jewelryInfo'),
		key: 'jewelry',
		sortable: false,
		minWidth: '120'
	},
	// {
	// 	title: $t('laborCost'),
	// 	key: 'laborCost',
	// 	sortable: false,
	// 	align: 'center',
	// 	value: (element: ObtainableItem) => '$'+ element.laborCost
	// },
	{
		title: $t('unitDetail'),
		key: 'info',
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
const fetchItem = async () => {
	loading.value = true;
	const data = await usePOS().list(filter.value);
	if (data){
		serverItems.value = data;
	}
	loading.value = false;
};
onMounted(()=>{
	fetchItem()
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
			<v-divider />
		</template>
		<template #no-data>
			<UtilEmpty />
		</template>
		<template #loading>
			<v-skeleton-loader
				type="list-item-two-line@2"
			/>
		</template>
		<template #item.resource="{value}">
			<v-chip
				variant="tonal"
				size="small"
				class="font-weight-bold"
				:color="resourceColor(value)"
			>{{value}}</v-chip>
		</template>
		<template #item.customer="{value, item}">
			<div class="py-1 d-flex justify-center align-start">
				<POSUtilCustomer
					:customer-id="item.customerId"
					:customer="value"
				/>
			</div>
		</template>
		<template #item.jewelry="{item}">
			<POSUtilJWInfo
				:item
			/>
		</template>
		<template #item.info="{item}">
			<POSUtilUnit
				:item
			/>
		</template>
		<template #item.action="{item}">
			<slot name="action" :item="item" />
		</template>
	</v-data-table-server>
</template>

<style scoped>

</style>