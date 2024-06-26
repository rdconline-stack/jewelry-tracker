<script setup lang="ts">
import type {Header} from "~/types/type";
import type {ListCast} from "~/types/cast";

const filterState = useState('filterCasting');
const loading = defineModel<boolean>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('entryNumber'),
		key: 'entry',
		sortable: false,
		width: 120

	},
	{
		title: $t('material'),
		key: 'material',
		width: 120
	},
	{
		title: $t('createdBy'),
		key: 'createdBy',
		width: 180
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
	},
	{
		title: $t('updatedBy'),
		key: 'updatedBy',
		width: 180
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		fixed: true
	},
	{
		title: $t('wax'),
		key: 'weightWax',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('estimate'),
		key: 'weightEstimate',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('actual'),
		key: 'weightActual',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('result'),
		key: 'weightResult',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('clean'),
		key: 'weightClean',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('shake'),
		key: 'weightShake',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('root'),
		key: 'weightRoot',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jewelry'),
		key: 'weightJewelry',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jewelryInfo'),
		key: 'detail',
		align: 'end'
	},
	{
		title: $t('status'),
		key: 'status',
		align: 'center',
		sortable: true,
		width: 100
	},
	{
		title: $t('action'),
		key: 'action',
		align: 'end',
		sortable: false,
		width: 50
	}
]);


const serverItems = ref<ListCast[]>([]);
const fetchItem = async () => {
	loading.value = true;
	const res = await useCast().listCast();
	if (res) {
		serverItems.value = res.casts;
	}
	loading.value = false;
}
defineExpose({
	fetchItem
})
</script>

<template>
	<v-data-table
		:headers="headers"
		:height="$vuetify.display.height - 185"
		:items-per-page-text="$t('itemsPerPageText')"
		:items="serverItems"
		:loading="loading"
		class="font-weight-bold"
		fixed-footer
		fixed-header
	>
		<template #no-data>
			<UtilEmpty
				:text="$t('noData')"
			/>
		</template>
		<template #loading>
			<v-skeleton-loader
				type="list-item-avatar-three-line@2"
			/>
		</template>
		<template #footer.prepend>
			{{ filterState }}
			<v-spacer/>
		</template>


		<template #item.entry="{item}">
			<div class="d-flex flex-column align-start my-2 ga-1">
				<v-chip
					border
					rounded
					class="font-weight-bold"
					variant="tonal"
					color="indigo"
				>
					{{ item.number }}
				</v-chip>
				<div>{{item.entryNumber}}</div>
			</div>
		</template>
		<template #item.material="{item}">
			<UtilMaterialView
				v-if="item.materialCode"
				:code="item.materialCode"
				:level="item.netLevel"
			/>
		</template>
		<template #item.createdBy="{value}">
			<LogicStaff :id="value" #="{fullName, avatarUrl}">
				<v-card width="180" border elevation="0"
						class="pa-2 my-1 d-flex flex-row align-center justify-space-between">
					<v-avatar size="40">
						<UtilImage
							:src="avatarUrl"
						/>
					</v-avatar>
					<div class="text-right flex-fill">{{ fullName }}</div>
				</v-card>
			</LogicStaff>
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				class="text-indigo-darken-3"
				:date="value"
				:show-day="true"
				format="DD/MM/YYYY hh:mm A"
			/>
		</template>
		<template #item.updatedBy="{value}">
			<LogicStaff v-if="value" :id="value" #="{fullName, avatarUrl}">
				<v-card width="180" border elevation="0"
						class="pa-2 my-1 d-flex flex-row align-center justify-space-between">
					<v-avatar size="40">
						<UtilImage
							:src="avatarUrl"
						/>
					</v-avatar>
					<div class="text-right flex-fill">{{ fullName }}</div>
				</v-card>
			</LogicStaff>
		</template>
		<template #item.updatedAt="{value}">
			<UtilDateView
				v-if="value"
				class="text-orange-darken-3"
				:date="value"
				:show-day="true"
				format="DD/MM/YYYY hh:mm A"
			/>
		</template>
		<template #item.weightWaxt="{value}">
			{{value}}
		</template>
		<template #item.detail="{item}">
			<v-btn
				variant="tonal"
				rounded
				append-icon="mdi-playlist-star"
				:text="$t('detail')"
			></v-btn>
		</template>

	</v-data-table>
</template>

<style scoped>

</style>