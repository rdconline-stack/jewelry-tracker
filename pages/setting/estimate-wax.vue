<script setup lang="ts">
import type {EstimateItem} from "~/types/cast";
import type {Header} from "~/types/type";

const items = ref<EstimateItem[]>();
const loading = ref(false);
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false
	},
	{
		title: $t('material'),
		key: 'materialCode'
	},
	{
		title: $t('netLevel'),
		key: 'netLevel',
		value: (element: EstimateItem) => `${element.netLevel}%`
	},
	{
		title: $t('factor'),
		key: 'factor',
		align: 'center',
		value: (element: EstimateItem) => `x${element.factor}`
	}
])
const onFetchData = async () => {
	loading.value = true
	const data = await useCast().listEstimate();
	if (data) {
		items.value = data;
	}
	loading.value = false
}
const edit = (event: any, body: any) => {
	console.log('event', event);
}
onMounted(async () => {
	await onFetchData();
})
</script>

<template>
	<v-data-table-virtual
		:loading
		:height="$vuetify.display.height - 131"
		:items="items"
		:headers
		hover
		fixed-header
		@click:row="edit"
	>
		<template #top>
			<div class="pa-2 ga-2 d-flex flex-row align-center">
				<v-text-field
					variant="outlined"
					append-inner-icon="mdi-magnify"
					hide-spin-buttons
					hide-details
					density="compact"
					:placeholder="$t('search')"
				/>
				<v-spacer/>
				<v-btn :text="$t('addEstimate')" append-icon="mdi-plus"/>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty
				image="/empty.png"
				:text="$t('noData')"
			/>
		</template>
		<template #item.index="{index}">
			{{index + 1}}.
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>