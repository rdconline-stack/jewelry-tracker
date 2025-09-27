<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const groups = useState<any[]>('customerGroups', () => {
	return []
});
const groupActive = computed(() => groups.value.filter((item: any) => item.isActive == true));

const filter = ref<any>({
	group: 'all',
	search: null,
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
		key: 'createdAt',
		sortable: false,
		align: 'center'
	},
	{
		key: 'updatedAt',
		sortable: false,
		align: 'center'
	},
	
];
const loading = ref(false);
const items = ref([]);
const itemsPerPage = ref(25);
const currentPage = ref(1)
const refresh = async () => {
	const data = await useCustomer().list()
	if (data) items.value = data.value;
}
const itemsComputed = computed(() => {
	let filtered = items.value ?? [];
	filtered = Array.from(filtered).map((item: any, index: number) => ({
		index: index + 1,
		...item,
	})).sort((a, b) => (new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
	if (filter.value.group !== 'all') filtered = Array.from(filtered).filter((item: any) => item.group === filter.value.group);
	if (filter.value.search) filtered = searchStringKey(filtered, ['name', 'phone', 'address'], filter.value.search);
	return filtered
})

onMounted(() => {
	useCustomer().groupList(true)
	refresh()
})
</script>

<template>
	<div class="d-flex flex-row align-center pa-1">
		<v-slide-group
			mandatory
			show-arrows
			v-model="filter.group"
		>
			<v-slide-group-item
				value="all"
				v-slot="{ isSelected, toggle }"
			>
				<v-btn
					:variant="isSelected ? 'flat' : 'tonal'"
					class="mr-1 "
					@click="toggle"
				>
					{{ $t('all') }}
				</v-btn>
			</v-slide-group-item>
			<v-slide-group-item
				v-for="group in groupActive"
				:key="group.id"
				:value="group.code"
				v-slot="{ isSelected, toggle }"
			>
				<v-btn
					:variant="isSelected ? 'flat' : 'tonal'"
					class="mr-1 font-weight-bold"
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
		hover
		fixed-footer
		fixed-header
		:height="$vuetify.display.height - 221"
		:headers
		:items="itemsComputed"
		:loading
		v-model:items-per-page="itemsPerPage"
		v-model:page="currentPage"
	>
		<template #top>
			<div class="pa-2 d-flex flex-row">
				<div>
					<v-text-field
						min-width="230"
						hide-details
						:label="$t('search')"
						placeholder="name, phone, address,...."
						append-inner-icon="$search"
						v-model="filter.search"
					/>
				</div>
			</div>
			<v-divider/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.createdAt="{item}">
			<UtilUserCreatedByProfile
				:item="item.createdByProfile"
				:date="item.createdAt"
				show-time-ago
			/>
		</template>
		<template #item.updatedAt="{item}">
			<UtilUserCreatedByProfile
				:item="item.updatedByProfile"
				:date="item.updatedAt"
				show-time-ago
			/>
		</template>
		<template #no-data>
			<UtilEmpty :text="$t('noData')"/>
		</template>
	</v-data-table>

</template>

<style scoped>

</style>