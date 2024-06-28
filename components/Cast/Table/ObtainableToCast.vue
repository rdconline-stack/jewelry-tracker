<script setup lang="ts">
import type {Header} from '~/types/type';
import {useDebounceFn} from "@vueuse/core";

const prop = defineProps<{
	selectedItems?: any[]
}>();
const emit = defineEmits<{
	(e: 'selected', item: any): void
}>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'start',
		width: 150
	},
	{
		title: $t('orderNumber'),
		key: 'orderNumber',
		sortable: false,
		align: 'start',
		width: 150
	},
	{
		title: $t('info'),
		key: 'info',
		sortable: false
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		width: 200
	},
	{
		title: $t('material'),
		key: 'material',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('action'),
		key: 'action',
		sortable: false,
		align: 'end'
	}
])
const loading = ref(false);
const filter = ref<any>({
	search: null
})
const serverItems = ref<any[]>();
const fetchItem = async () => {
	loading.value = true;
	const data = await useJewelry().listObtainableToCast();
	if (data) {
		serverItems.value = data
	}
	loading.value = false
}
const debounceFetch = useDebounceFn(fetchItem, 800);
const selectToUse = (item: any) => {
	emit('selected', item)
}
const disabled = (selected: any) => {
	if (prop.selectedItems && prop.selectedItems.length > 0) {
		return !!(
			prop.selectedItems.find((item: any) => (item.id == selected.id))
			|| prop.selectedItems[0].materialCode !== selected.materialCode
			|| prop.selectedItems[0].netLevel !== selected.netLevel
		);
	}
	return false
}
</script>

<template>
	<v-data-table-virtual
		fixed-header
		width="auto"
		:headers="headers"
		:height="$vuetify.display.height - 160"
		:items="serverItems"
		:loading="loading"
		hover
	>
		<template #top>
			<div class="pa-2 d-flex flex-row align-center ga-2">
				<v-text-field
					:placeholder="$t('search')"
					variant="outlined"
					density="comfortable"
					hide-details
					v-model="filter.search"
					@update:model-value="debounceFetch"
				/>
				<v-btn
					variant="flat"
					icon="mdi-magnify"
					:loading="loading"
					:disabled="loading"
					@click="fetchItem"
				/>
			</div>
			<v-divider></v-divider>
		</template>
		<template #no-data>
			<UtilEmpty
				:text="$t('notFound')"
			/>
		</template>
		<template #loading>
			<v-skeleton-loader type="list-item-three-line@2"></v-skeleton-loader>
		</template>
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				v-if="value"
				:date="value"
				format="DD/MM/YY hh:mm A"
				:show-day="true"
			/>
		</template>
		<template #item.info="{item}">
			<UtilJewelryInformation
				class="my-2"
				:elevation="0"
				:width="300"
				:item
				:show-material="false"
				:dialog-image="true"
				:hide-weight="true"
			/>
		</template>
		<template #item.customerId="{value}">
			<LogicCustomer :id="value" #="{customerName, color,group}">
				<div>
					<b :class="`text-${color}`">{{ group }}</b>
					<span>-{{ customerName }}</span>
				</div>
			</LogicCustomer>
		</template>
		<template #item.material="{item}">
			<UtilMaterialView
				:level="item.netLevel"
				:code="item.materialCode"
			/>
		</template>
		<template #item.action="{item}">
			<v-btn
				elevation="4"
				:disabled="disabled(item)"
				:text="$t('pick')"
				@click="selectToUse(item)"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>