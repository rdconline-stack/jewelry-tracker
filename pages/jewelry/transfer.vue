<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';
import type { Header, Jewelry, Util, Weight } from '~/types/type';

type WeightType = Pick<Weight, 'weightInit'>;
type ItemType = Omit<Jewelry & Util & WeightType, 'jewellerIds' | 'categoryId' | 'isManufacturing'>;
const overlay = ref(false);
const selectedItem = ref<{ complement: ItemType, entry: any, parentItem: any }>();
const status = ref<any[]>([
	{
		title: $t('pending'),
		value: true
	},
	{
		title: $t('accepted'),
		value: false
	},
	{
		title: $t('deleted'),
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
		title: $t('description'),
		key: 'description',
		width: 220,
		align: 'start',
		sortable: false,
	},
	{
		title: $t('cast'),
		key: 'castEntryNumber',
		align: 'start',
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
		title: $t('createdBy'),
		key: 'updatedByProfile',
		sortable: false,
		align: 'end',
		width: 150
	},
	{
		title: $t('action'),
		key: 'action',
		sortable: false,
		align: 'end',
		width: 200
	},
])

const url = ref<string>('/api/inventory/jewelry/transfer');
const itemsPerPage = ref(25);
const currentPage = ref(1);
const refBtn = ref()

const filter = ref<any>(
	{
		search: null,
		entryCategoryIds: null,
		jewellerIds: [],
		isNet: false,
	}
);

const height = ref(265);

const loading = ref<boolean>(false);
const dialog = ref(false)

const updateFilter = (event: any) => {
	if (event) {
		filter.value = { ...filter.value, ...event };
		refresh();
	}
	dialog.value = false
}
const refresh = () => {
	if (refBtn.value) {
		refBtn.value.click()
	}
}
const throttleSearch = useDebounceFn(refresh, 1200)
onMounted(() => {
	useEntryCategory().list();
	useStaff().list();
})
</script>

<template>
	<UtilTableServer :item-per-page="itemsPerPage" :url
		#default="{ items, loading, pagination, handlerPagination, summary, onFilter }">
		<v-data-table-server v-model:items-per-page="itemsPerPage" :headers
			:items-per-page-text="$t('itemsPerPageText')" :loading :items :items-length="pagination?.totalRecord || 0"
			:height="$vuetify.display.height - height" @update:itemsPerPage="handlerPagination({ limit: $event })"
			@update:page="handlerPagination({ page: $event })" @update:sortBy="handlerPagination({ sortBy: $event })"
			fixed-footer fixed-header hover>
			<template #top>
				<div class="pa-3 d-flex flex-row align-center ga-2">
					<v-sheet width="200">
						<v-select :label="$t('status')" prepend-inner-icon="mdi-strategy" variant="outlined"
							density="comfortable" hide-details :items="status" v-model="filter.isFinished"
							@update:model-value="updateFilter">

						</v-select>
					</v-sheet>
					<v-sheet width="250">
						<v-text-field :label="$t('search')" variant="outlined" density="comfortable" hide-details
							@update:model-value="throttleSearch" v-model.lazy="filter.search" clearable></v-text-field>
					</v-sheet>
					<v-btn :loading="loading" :disabled="loading" @click="onFilter" icon="mdi-magnify"></v-btn>
				</div>
				<v-divider></v-divider>
			</template>
			<template #loading>
				<v-skeleton-loader type="list-item-two-line@2" />
			</template>
			<template #no-data>
				<UtilEmpty :title="$t('noData')" />
			</template>
			<template #item.entryInfo="{ item }">
				<div class="d-flex flex-column align-baseline ga-1 py-2">
					<LogicEntryCategory v-if="item.entryCategoryId" :id="parseInt(item.entryCategoryId)"
						#="{ icon, color, title }">
						{{ item.entryNumber }}
						<v-chip size="small" label variant="tonal" :text="title" :color="color" :prepend-icon="icon" />
						<v-btn v-if="item.castStatus == 'cut'" @click="openAction(item, 'merge')" variant="elevated"
							size="small" :text="$t('merge')" color="primary" append-icon="mdi-merge"
							class="font-weight-bold" />
					</LogicEntryCategory>
					<v-chip size="small" class="font-weight-bold" color="warning" :text="$t('noData')"
						v-if="!item.entryCategoryId" append-icon="mdi-sync-alert" />
				</div>
			</template>
			<template #item.jwInfo="{ item }">
				<div class="d-flex justify-center py-1">
					<UtilJewelryInformation :show-material="false" :elevation="1" :width="320" :item="item"
						:dialog-image="true" />
				</div>
			</template>
			<template #item.material="{ item }">
				<UtilMaterialView :code="item.materialCode" :level="item.netLevel" />
			</template>
			<template #item.updatedByProfile="{ item }">
				<UtilCreateUpdateMerge :created-at="item.createdAt" :created-by-profile="item.createdByProfile"
					:updated-at="item.updatedAt || ''" :updated-by-profile="item.updatedByProfile" />
			</template>
			<template #item.action="{ item }">
				<v-icon v-if="item.isLocked" color="grey">mdi-lock
				</v-icon>
				<v-btn variant="text" :title="$t('delete')" icon="mdi-delete"
					color="error" class="font-weight-bold" :disabled="item.isLocked" />
				<v-btn variant="text" :title="$t('edit')" icon="$edit"
					class="font-weight-bold" />
			</template>
		</v-data-table-server>
		<button class="d-none" ref="refBtn" @click="onFilter(filter)"></button>
	</UtilTableServer>
	<v-overlay :model-value="overlay" class="align-center justify-center">
		<v-progress-circular color="primary" size="64" indeterminate></v-progress-circular>
	</v-overlay>
	<div>
		<v-dialog v-model="dialog" persistent width="auto">
		</v-dialog>
	</div>
</template>

<style scoped></style>