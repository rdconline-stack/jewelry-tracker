<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const groups = (await useCustomer().groupList());
const groupActive = computed(() => groups.value.filter((item: any) => item.isActive == true));

const filter = ref<any>({
	group: null
});
const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 30,
	},
	{
		title: $t('shopType'),
		key: 'type',
	},
	{
		title: $t('customerName'),
		key: 'name',
		sortable: false
	},
	{
		title: $t('phone'),
		key: 'phone',
		sortable: false
	},
	{
		title: $t('address'),
		key: 'address',
		sortable: false
	},
	{
		key: 'updatedAt',
		sortable: false,
		align: 'center'
	},
	{
		key: 'action',
		sortable: false,
		align: 'end'
	}
];
const loading = ref(false)
const refresh = () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false;
	}, 1200)
}
</script>

<template>
	<div class="d-flex flex-row align-center px-1">
		<v-slide-group
			mandatory
			show-arrows
			v-model="filter.group"
			@update:model-value="refresh"
		>
			<v-slide-group-item
				v-for="group in groupActive"
				:key="group.id"
				:value="group.id"
				v-slot="{ isSelected, toggle }"
			>
				<v-btn
					:variant="isSelected ? 'flat' : 'text'"
					class="ma-1 font-weight-bold"
					@click="toggle"
				>
					{{ group.code }}
				</v-btn>
			</v-slide-group-item>
		</v-slide-group>
		<v-spacer/>
		<v-btn append-icon="mdi-plus">
			{{ $t('create') + $t('customer') }}
		</v-btn>
	</div>
	<v-divider/>
	<v-data-table
		:height="$vuetify.display.height - 160"
		:headers
		:items="[]"
		:loading
	>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #no-data>
			<UtilEmpty :text="$t('noData')"/>
		</template>
	</v-data-table>

</template>

<style scoped>

</style>