<script setup lang="ts">
import type {Header} from "~/types/type";
import type {InventoryMovement} from "~/types/inventory";

const prop = withDefaults(defineProps<{
	id: number;
	minusHeight?: number
}>(), {
	minusHeight: 170
});
const loading = ref(false);
const serverItems = ref<InventoryMovement[]>()
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('status'),
		key: 'status',
		sortable: false,
	},
	{
		title: $t('invoiceNumber'),
		key: 'invoiceNumber',
		sortable: false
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
		key: 'description',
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
	const data = await useInventory().movementById({
		id: prop.id
	})
	if (data) {
		serverItems.value = data;
	}
	loading.value = false
};
const colorStatus = (status: 'Imported' | 'POS' | 'Exported') => {
	if (status === 'POS'){
		return 'success'
	}else if(status === 'Imported'){
		return 'primary'
	}
	return ''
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
		<template #item.status="{value}">
			<v-chip size="small" class="font-weight-bold" :color="colorStatus(value)">
				{{ value }}
			</v-chip>
		</template>
		
		<template #item.description="{value}">
			<UtilNoteView
				class="my-1"
				:width="200"
				:height="60"
				:note="value"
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