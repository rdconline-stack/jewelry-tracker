<script setup lang="ts">
import type {Header, Jewelry, Util, Weight} from '~/types/type';
import {useDebounceFn} from "@vueuse/core";
import type {Pagination} from "~/types/pagination";

const filter = ref<any>({
	status: null,
	isComplement: true,
	isFinished: false,
	search: null,
})
type WeightType = Pick<Weight, 'weightInit'>;
type ItemType = Omit<Jewelry & Util & WeightType, 'jewellerIds' | 'categoryId' | 'isManufacturing'>;
const loading = ref(false);
const overlay = ref(false);
const dialog = ref(false);
const selectedItem = ref<{ complement: ItemType, entry: any, parentItem: any }>();
const status = ref<any[]>([
	{
		title: $t('merged'),
		value: true
	},
	{
		title: $t('unmerged'),
		value: false
	},
])
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		align: 'center',
		sortable: false,
	},
	{
		title: $t('entryInfo'),
		key: 'entryInfo',
		width: 220,
		align: 'start',
		sortable: false,
		value: (item: ItemType) => item.entryId,
	},
	{
		title: $t('jewelryInfo'),
		key: 'jwInfo',
		align: 'center',
		sortable: false
	},
	{
		title: $t('material'),
		key: 'material',
		width: 220,
		align: 'start',
		sortable: false,
	},

	{
		title: $t('createdBy'),
		key: 'createdByProfile',
		sortable: true,
		align: 'end'
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('updatedBy'),
		key: 'updatedByProfile',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('merge'),
		key: 'merge',
		sortable: false,
		align: 'end',
		width: 120
	},
])
const serverItems = ref<ItemType[]>();
const itemPerPage = ref<number>(10);
const serverPagination = ref<Partial<Pagination>>()
const fetchData = async () => {
	loading.value = true;
	filter.value.limit = itemPerPage.value;
	const {records, pagination} = await useJewelry().list(filter.value);
	serverItems.value = records;
	serverPagination.value = pagination;
	loading.value = false;
}

const handlerPagination = (event: any) => {
	filter.value = {...filter.value, ...useUtil().handlePageChange(event, filter.value)};
	fetchData();
}
const updateItemPerPage = (event: number) => {
	itemPerPage.value = event;
	handlerPagination({limit: itemPerPage.value});
}
const debounceFetch = useDebounceFn(fetchData, 1200)

const openMergeToEntry = async (item: ItemType) => {
	overlay.value = true;
	const entry = await useEntry().findById({entryId: item.entryId});
	const details = await useEntry().detail({entryId: item.entryId});
	const parentItem = details.find(dt => dt.jewelryCode === item.parentCode);
	overlay.value = false;
	selectedItem.value = {
		complement: item,
		entry,
		parentItem
	};
	dialog.value = true

}
onMounted(() => {
	fetchData();
	useEntryCategory().list();
	useStaff().list();
})
</script>

<template>
	<v-data-table-server
		v-model:items-per-page="itemPerPage"
		:headers="headers"
		:loading="loading"
		:height="$vuetify.display.height - 184"
		:items="serverItems"
		:items-length="serverPagination?.totalRecord || 0"
		:items-per-page-text="$t('itemsPerPageText')"
		@update:items-per-page="updateItemPerPage"
		@update:page="handlerPagination({page: $event})"
		@update:sortBy="handlerPagination({sortBy: $event})"
		hover
	>
		<template #top>
			<div class="pa-3 d-flex flex-row align-center ga-2">
				<v-sheet width="200">
					<v-select
						:label="$t('status')"
						prepend-inner-icon="mdi-strategy"
						variant="outlined"
						density="comfortable"
						hide-details
						:items="status"
						v-model="filter.isFinished"
						@update:model-value="fetchData"
					>

					</v-select>
				</v-sheet>
				<v-sheet width="250">
					<v-text-field
						:label="$t('search')"
						variant="outlined"
						density="comfortable"
						hide-details
						@update:model-value="debounceFetch"
						v-model.lazy="filter.search"
						clearable
					></v-text-field>
				</v-sheet>
				<v-btn
					:loading="loading"
					:disabled="loading"
					@click="fetchData"
					icon="mdi-magnify"
				></v-btn>
			</div>
			<v-divider></v-divider>
		</template>
		<template #loading>
			<v-skeleton-loader type="list-item-two-line@2"/>
		</template>
		<template #no-data>
			<UtilEmpty
				:title="$t('noData')"
			/>
		</template>
		<template #item.entryInfo="{ item }">
			<div
				class="d-flex flex-column align-baseline ga-1 py-2"
			>
				<LogicEntryCategory
					v-if="item.entryCategoryId"
					:id="parseInt(item.entryCategoryId)"
					#="{icon,color,title}"
				>
					<v-chip
						size="small"
						label
						variant="flat"
						:text="title"
						:color="color"
						:prepend-icon="icon"
					/>
				</LogicEntryCategory>
				<v-chip
					size="small"
					class="font-weight-bold"
					color="warning"
					:text="$t('noData')"
					v-if="!item.entryCategoryId"
					append-icon="mdi-sync-alert"
				/>
			</div>
		</template>
		<template #item.jwInfo="{item}">
			<div class="d-flex justify-center py-1">
				<UtilJewelryInformation
					:show-material="false"
					:elevation="1"
					:width="320"
					:item="item"
					:dialog-image="true"
				/>
			</div>
		</template>
		<template #item.material="{item}">
			<UtilMaterialView
				:code="item.materialCode"
				:level="item.netLevel"
			/>
		</template>
		<template #item.createdByProfile="{value}">
			<div class="d-flex justify-end">
				<UtilUser
					v-if="value"
					:avatar-url="value.coverbackground"
					:first-name="value.firstname"
					:last-name="value.lastname"
				/>
			</div>
		</template>
		<template #item.createdAt="{value}">
			<div class="d-flex justify-end">
				<UtilDateView
					:date="value"
					format="DD/MM/YYYY hh:mm A"
					:show-day="true"
				/>
			</div>
		</template>
		<template #item.updatedByProfile="{value}">
			<div class="d-flex justify-end">
				<UtilUser
					v-if="value"
					:avatar-url="value.coverbackground"
					:first-name="value.firstname"
					:last-name="value.lastname"
				/>
			</div>
		</template>
		<template #item.updatedAt="{value}">
			<div class="d-flex justify-end" v-if="value">
				<UtilDateView
					:date="value"
					format="DD/MM/YYYY hh:mm A"
					:show-day="true"
				/>
			</div>
		</template>
		<template #item.merge="{item}">
			<div v-if="item.productionStep === 'MERGED'">
				<v-btn
					class="font-weight-bold"
					readonly
					variant="tonal"
					:text="$t('checked')"
					color="success"
					append-icon="mdi-checkbox-marked-circle-outline"
				/>
			</div>
			<div v-else-if="item.entryId">
				<v-btn
					@click="openMergeToEntry(item)"
					variant="elevated"
					:text="$t('merge')"
					color="indigo"
					append-icon="mdi-merge"
					class="font-weight-bold"
				/>
			</div>
		</template>
	</v-data-table-server>
	<v-overlay
		:model-value="overlay"
		class="align-center justify-center"
	>
		<v-progress-circular
			color="primary"
			size="64"
			indeterminate
		></v-progress-circular>
	</v-overlay>
	<div>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<EntryFormAddComplement
				v-bind="selectedItem"
				@close="dialog = false"
				@updated="fetchData"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>