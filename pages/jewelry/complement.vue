<script
	setup
	lang="ts"
>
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
const dialog = ref({
	value: false,
	loading: false,
	message: '',
	type: ''
});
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

const openAction = async (item: ItemType, type: 'merge' | 'delete' | 'removeCast' | 'edit') => {
	dialog.value.loading = false;
	dialog.value.message = '';
	if (type == 'merge') {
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
	} else {
		selectedItem.value = {
			complement: item,
			entry: null,
			parentItem: null
		};
	}
	dialog.value.value = true;
	dialog.value.type = type;
	
}
const confirmDelete = computed(() => {
	return {
		jewelryCode: selectedItem.value?.complement.code,
		avatarUrl: selectedItem.value?.complement?.avatarUrl,
		title: $t('delete'),
		isAdd: false,
		icon: 'mdi-delete',
	}
});
const onDelete = async () => {
	overlay.value = true;
	dialog.value.loading = true;
	const res = await useJewelry().cancel({
		jewelryCode: selectedItem.value?.complement.code, note: $t('remove')
	})
	if (res) {
		dialog.value.value = false
		fetchData();
	}
	overlay.value = false
	dialog.value.loading = false;
}
const removeCast = async () => {
	const res = await useCast().upsertDetail({
		castId: selectedItem.value?.complement.castId,
		jewelryId: selectedItem.value?.complement.id,
		status: 'deleted',
		isJewelryCancel: true
	});
}
onMounted(() => {
	fetchData();
	useEntryCategory().list();
	useStaff().list();
})
</script >

<template >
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
		fixed-header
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
					
					</v-select >
				</v-sheet >
				<v-sheet width="250">
					<v-text-field
						:label="$t('search')"
						variant="outlined"
						density="comfortable"
						hide-details
						@update:model-value="debounceFetch"
						v-model.lazy="filter.search"
						clearable
					></v-text-field >
				</v-sheet >
				<v-btn
					:loading="loading"
					:disabled="loading"
					@click="fetchData"
					icon="mdi-magnify"
				></v-btn >
			</div >
			<v-divider ></v-divider >
		</template >
		<template #loading>
			<v-skeleton-loader type="list-item-two-line@2"/>
		</template >
		<template #no-data>
			<UtilEmpty
				:title="$t('noData')"
			/>
		</template >
		<template #item.castEntryNumber="{item}">
			<template v-if="item.castStatus">
				<div class="d-flex ga-2 align-center">
					<UtilPhotos :src="item.castPhotoUrls"/>
					<v-sheet width="150">
						<LogicCastColor
							:status="item.castStatus"
							#="{color}"
						>
							<v-chip
								class="font-weight-bold"
								:color="color"
							>
								{{ item.castRemark }}
							</v-chip >
						</LogicCastColor >
						{{ item.castEntryNumber }}
						<div class="d-flex align-center">
							<CastUtilStatus
								:value="item.castStatus"
								class="d-flex mt-1"
							/>
							<v-btn
								v-if="item.castStatus == 'wax' && useAuthCheck('view_check_casting')"
								color="error"
								size="x-small"
								@click="openAction(item, 'removeCast')"
								prepend-icon="mdi-close"
							>{{ $t('remove') }}
							</v-btn >
						</div >
					</v-sheet >
				</div >
			</template >
			<v-chip
				size="small"
				class="font-weight-bold"
				color="warning"
				:text="$t('noData')"
				append-icon="mdi-sync-alert"
				v-else
			/>
		</template >
		<template #item.entryInfo="{ item }">
			<div
				class="d-flex flex-column align-baseline ga-1 py-2"
			>
				<LogicEntryCategory
					v-if="item.entryCategoryId"
					:id="parseInt(item.entryCategoryId)"
					#="{icon,color,title}"
				>
					{{ item.entryNumber }}
					<v-chip
						size="small"
						label
						variant="tonal"
						:text="title"
						:color="color"
						:prepend-icon="icon"
					/>
					<v-btn
						v-if="item.castStatus == 'cut'"
						@click="openAction(item, 'merge')"
						variant="elevated"
						size="small"
						:text="$t('merge')"
						color="primary"
						append-icon="mdi-merge"
						class="font-weight-bold"
					/>
				</LogicEntryCategory >
				<v-chip
					size="small"
					class="font-weight-bold"
					color="warning"
					:text="$t('noData')"
					v-if="!item.entryCategoryId"
					append-icon="mdi-sync-alert"
				/>
			</div >
		</template >
		<template #item.jwInfo="{item}">
			<div class="d-flex justify-center py-1">
				<UtilJewelryInformation
					:show-material="false"
					:elevation="1"
					:width="320"
					:item="item"
					:dialog-image="true"
				/>
			</div >
		</template >
		<template #item.material="{item}">
			<UtilMaterialView
				:code="item.materialCode"
				:level="item.netLevel"
			/>
		</template >
		<template #item.updatedByProfile="{item}">
			<UtilCreateUpdateMerge
				:created-at="item.createdAt"
				:created-by-profile="item.createdByProfile"
				:updated-at="item.updatedAt || ''"
				:updated-by-profile="item.updatedByProfile"
			/>
		</template >
		<template #item.action="{item}">
			<v-icon
				v-if="item.isLocked"
				color="grey"
			>mdi-lock
			</v-icon >
			<v-btn
				@click="openAction(item, 'delete')"
				variant="text"
				:title="$t('delete')"
				icon="mdi-delete"
				color="error"
				class="font-weight-bold"
				:disabled="item.isLocked"
			/>
			<v-btn
				@click="openAction(item, 'edit')"
				variant="text"
				:title="$t('edit')"
				icon="$edit"
				class="font-weight-bold"
			/>
		</template >
	</v-data-table-server >
	<v-overlay
		:model-value="overlay"
		class="align-center justify-center"
	>
		<v-progress-circular
			color="primary"
			size="64"
			indeterminate
		></v-progress-circular >
	</v-overlay >
	<div >
		<v-dialog
			v-model="dialog.value"
			persistent
			width="auto"
		>
			<EntryFormAddComplement
				v-bind="selectedItem"
				@close="dialog.value = false"
				@updated="fetchData"
				v-if="dialog.type == 'merge'"
			/>
			<v-card
				v-if="dialog.type == 'removeCast'"
			>
				<v-banner
					color="warning"
					lines="one"
				>
					<template v-slot:text>
						{{ $t('remove') }}? {{ selectedItem?.complement?.code }}<br >
					</template >
					
					<template v-slot:actions>
						<v-btn @click="dialog.value = false">
							{{ $t('cancel') }}
						</v-btn >
						
						<v-btn
							@click="removeCast"
							:loading="dialog.loading"
							:disabled="dialog.loading"
						>
							{{ $t('confirm') }}
						</v-btn >
					</template >
				</v-banner >
			</v-card >
			<JewelryFormAdd
				:edit="selectedItem?.complement"
				@close="dialog.value = false"
				v-if="dialog.type == 'edit'"
			/>
			<JewelryFormCancel
				:edit="selectedItem?.complement"
				@close="dialog.value = false"
				v-if="dialog.type == 'delete'"
			/>
		</v-dialog >
	</div >
</template >

<style scoped>

</style >