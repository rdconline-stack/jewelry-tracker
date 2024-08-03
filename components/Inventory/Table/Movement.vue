<script setup lang="ts">
import type {Header} from "~/types/type";
import type {InventoryMovement} from "~/types/inventory";
import type {Pagination} from "~/types/pagination";

const prop = withDefaults(defineProps<{
	id: number;
	minusHeight?: number
}>(), {
	minusHeight: 170
});
const loading = ref(false);
const serverItems = ref<InventoryMovement[]>();
const serverPagination = ref<Pagination>()
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('status'),
		key: 'movementType',
		sortable: false,
	},
	{
		title: $t('photo'),
		key: 'avatarUrl',
		sortable: false
	},
	{
		title: $t('early') + $t('weight') + '(Tl)',
		key: 'earlyWeight',
		sortable: false
	},
	{
		title: $t('early') + $t('quantity') + '(Pcs)',
		key: 'earlyQuantity',
		sortable: false,
		fixed: true
	},
	{
		title: $t('weight') + '(Tl)',
		key: 'weight',
		sortable: false
	},
	{
		title: $t('quantity') + '(Pcs)',
		key: 'quantity',
		sortable: false
	},
	{
		title: $t('remark'),
		key: 'movementDescription',
		sortable: false,
		width: 250
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile'
	},
	{
		title: $t('createdAt'),
		key: 'createdAt'
	},
	{
		title: '',
		key: 'action',
		sortable: false,
		align: 'end'
	},
])
const fetchItem = async () => {
	loading.value = true;
	const {records, pagination} = await useInventory().movementById({
		itemId: prop.id,
		branchId: 'H18'
	})
	if (records) {
		serverItems.value = records;
	}
	if (pagination) {
		serverPagination.value = pagination;
	}
	loading.value = false
};
const colorStatus = (status: 'import' | 'point_of_sale' | 'export') => {
	if (status === 'import') {
		return {color: 'warning', icon: 'mdi-arrow-down'}
	} else if (status === 'point_of_sale') {
		return {color: 'primary', icon: 'mdi-ticket-percent-outline'}
	} else if (status === 'export') {
		return {color: 'error', icon: 'mdi-arrow'}
	}
	return {
		color: '',
		icon: ''
	}
}
defineExpose({
	fetchItem
})
onMounted(() => {
	fetchItem();
})
</script>

<template>
	<v-data-table-virtual
		hover
		fixed-header
		class="text-body-2 border"
		:headers
		:loading
		:items="serverItems"
		:height="$vuetify.display.height - minusHeight"
	>
		<template #top>
			<div class=" d-flex flex-row align-center">
				<v-responsive max-width="220" class="pa-2">
					<v-text-field
						density="comfortable"
						variant="outlined"
						append-inner-icon="mdi-magnify"
						hide-details
						:label="$t('search')"
					></v-text-field>
				</v-responsive>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #loading>
			<v-skeleton-loader type="list-item-two-line@2"/>
		</template>
		<template #item.movementType="{value}">
			<v-chip
				size="small"
				variant="tonal"
				class="font-weight-bold text-capitalize"
				:color="colorStatus(value).color"
				:prepend-icon="colorStatus(value).icon"
			>
				{{ value }}
			</v-chip>
		</template>
		<template #item.avatarUrl="{value}">
			<UtilImage
				:height="80"
				:src="value"
				:width="80"
				:dialog="true"
			/>
		</template>
		<template #item.description="{value}">
			<UtilNoteView
				class="my-1"
				:width="200"
				:height="60"
				:note="value || ''"
			/>
		</template>
		<template #item.createdByProfile="{value}">
			<UtilUserCreatedByProfile
				v-if="value"
				:item="value"
			/>
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				format="DD/MM/YY hh:mm A"
				:show-day="true"
				v-if="value"
				:date="value"
			/>
		</template>
		<template #item.action="{item}">
			<UtilGroupAction
				:item
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>