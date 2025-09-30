<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {CustomerGroup, CustomerUpsertForm} from "#components";

const groups = useState<any[]>('customerGroups', () => {
	return []
});
const groupActive = computed(() => Array.from(groups.value)
	.filter(g => g.customerCount > 0)
	.sort((a, b) => b.customerCount - a.customerCount));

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
		title: $t('group'),
		key: 'group',
		width: '200',
		sortable: false,
	},
	{
		title: $t('type') + $t('shop'),
		key: 'type',
		width: '200',
		sortable: false,
	},
	{
		title: $t('photo') + $t('avatar'),
		key: 'avatarUrl',
		sortable: false,
		width: '150',
		align: 'center',
	},
	{
		title: $t('customerName'),
		key: 'name',
		sortable: false,
		width: '200',
	},
	{
		title: $t('phone'),
		key: 'phone',
		sortable: false,
		width: '200',
	},
	{
		title: $t('address'),
		key: 'address',
		sortable: false
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		sortable: false,
		align: 'center',
		width: '250'
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'center',
		width: '250'
	},

];
const loading = ref(false);
const items = ref([]);
const itemsPerPage = ref(25);
const currentPage = ref(1);

const dialog = ref(false)
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});

const groupMap = useState<any>('customerGroupMap');

const refresh = async () => {
	loading.value = true;
	const data = await useCustomer().list(true)
	if (data) items.value = data.value;
	loading.value = false;
}
const itemsComputed = computed(() => {
	let filtered = [];
	if (items.value) filtered = items.value
	filtered = Array.from(filtered).sort((a, b) => (new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
	if (filter.value.group !== 'all') filtered = Array.from(filtered).filter((item: any) => item.group === filter.value.group);
	if (filter.value.search) filtered = searchStringKey(filtered, ['name', 'phone', 'address'], filter.value.search);
	return filtered
})

const create = () => {
	component.value = CustomerUpsertForm;
	bind.value = {
		prop: {},
		event: {
			close
		}
	}
	dialog.value = true
}
const selected = (a, b) => {
	component.value = CustomerUpsertForm;
	bind.value = {
		prop: {
			customer: b.item
		},
		event: {
			close
		}
	}
	if (b.item) dialog.value = true
}

const close = (e: any) => {
	if (e) refresh()
	dialog.value = false
}
const onGroup = () => {
	component.value = CustomerGroup;
	bind.value = {
		prop: {},
		event: {close}
	}
	dialog.value = true
}
onMounted(() => {
	useCustomer().groupList(true)
	refresh()
})
</script>

<template>
	<div class="d-flex flex-row align-center pa-1">
		<v-sheet :max-width="$vuetify.display.width - 300">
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
						<v-chip
							size="x-small"
							variant="elevated"
							color="success"
						>x{{ group.customerCount }}
						</v-chip>
					</v-btn>
				</v-slide-group-item>
			</v-slide-group>
		</v-sheet>
		<v-spacer/>
		<v-btn-group
			divided
			border
		>
			<v-btn
				:text="$t('group')"
				append-icon="mdi-account-group-outline"
				@click="onGroup"
			/>
			<v-btn
				append-icon="mdi-plus"
				class="font-weight-bold"
				@click="create"
			>
				{{ $t('create') + $t('customer') }}
			</v-btn>
		</v-btn-group>
	</div>
	<v-divider/>
	<v-data-table
		hover
		fixed-footer
		fixed-header
		show-current-page
		:height="$vuetify.display.height - 233"
		:headers
		:items="itemsComputed"
		:loading
		:items-per-page-text="$t('itemsPerPageText')"
		v-model:items-per-page="itemsPerPage"
		v-model:page="currentPage"
		@click:row="selected"
	>
		<template #top>
			<div class="pa-2 ga-2 d-flex flex-row">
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
				<div>
					<v-btn
						icon="$reset"
						@click="refresh"
					></v-btn>
				</div>
			</div>
			<v-divider/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.index="{index}">
			<b>{{ (index + 1) + (itemsPerPage * currentPage) - itemsPerPage }}.</b>
		</template>
		<template #item.group="{value}">
			<v-chip
				label
				:color="groupMap[value] ? groupMap[value]?.color : ''"
				variant="elevated"
				class="font-weight-bold"
			>{{ value }}
			</v-chip>
		</template>
		<template #item.avatarUrl="{value, item}">
			<div class="d-flex justify-center">
				<UtilImgWithHover
					v-if="value"
					:width="80"
					:height="80"
					:init-size="180"
					:src="value"
				/>
				<v-sheet
					v-else
					rounded
					:width="80"
					:height="80"
					class="d-flex flex-column align-center justify-center"
				>
					<v-avatar
						:color="groupMap[item.group]?.color"
						size="50"
						class="text-h5"
						:text=" item.name[0]"
					></v-avatar>
				</v-sheet>
			</div>
		</template>
		<template #header.name="{column}">
			<b>{{ column.title }}</b>
		</template>
		<template #item.name="{value}">
			<b>{{ value }}</b>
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
	<v-dialog
		v-model="dialog"
		persistent
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>

</template>

<style scoped>

</style>