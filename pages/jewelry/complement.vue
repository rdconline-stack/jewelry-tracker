<script
	setup
	lang="ts"
>
import type {Header, Jewelry, Util, Weight} from '~/types/type';

const filter = ref<any>({
	status: null,
	isComplement: true,
	isFinished: false,
	search: null,
})
type WeightType = Pick<Weight, 'weightInit'>;
type ItemType = Omit<Jewelry & Util & WeightType, 'jewellerIds' | 'categoryId' | 'isManufacturing'>;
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
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		align: 'start',
		width: 180,
	},
	{
		title: $t('jewelryInfo') + $t('init'),
		key: 'parent',
		align: 'center',
		sortable: false,
		width: 280
	},
	{
		title: $t('complement'),
		key: 'complement',
		align: 'center',
		sortable: false,
		width: 280
	},
	{
		title: $t('description'),
		key: 'description',
		align: 'center',
		sortable: false,
		width: 200,
		fixed: true
	},
	{
		title: $t('complementResource'),
		key: 'cast',
		align: 'center',
		sortable: false,
		width: 200
	},
	{
		title: $t('entryInfo'),
		key: 'entryInfo',
		width: 220,
		align: 'start',
		sortable: false,
		value: (item: ItemType) => item.entryId,
	},
	//
	// {
	// 	title: $t('createdBy'),
	// 	key: 'updatedByProfile',
	// 	sortable: false,
	// 	align: 'end',
	// 	width: 150
	// },
	{
		title: $t('action'),
		key: 'action',
		sortable: false,
		align: 'end',
		width: 200
	},
])
const itemPerPage = ref(25);

const btnRef = ref()
const refreshTable = () => {
	btnRef.value.click()
}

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
const removeCast = async () => {
	dialog.value.loading = true;
	const res = await useCast().upsertDetail({
		castId: selectedItem.value?.complement.castId,
		jewelryId: selectedItem.value?.complement.id,
		status: 'deleted',
		isJewelryCancel: true
	});
	dialog.value.loading = false;
	if (res) {
		dialog.value.value = false;
	}
}
onMounted(() => {
	btnRef.value.click()
	useEntryCategory().list();
	useStaff().list();
})
</script>

<template>
	
	<UtilTableServer
		url="/api/jewelry_list"
		:item-per-page="itemPerPage"
		:filter
		#default="{loading, items, pagination, handlerPagination, movePage, currentPage, onFilter}"
	>
		
		<v-data-table-server
			density="comfortable"
			:headers
			:loading="loading"
			:height="$vuetify.display.height - 170"
			:items
			:items-length="pagination?.totalRecords || 0"
			:items-per-page-text="$t('itemsPerPageText')"
			fixed-header
			hover
		>
			<!--<editor-fold desc="Table Feature">-->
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
							@update:model-value="onFilter(filter)"
						/>
					
					</v-sheet>
					<v-sheet width="250">
						<v-text-field
							class="font-weight-bold"
							placeholder="លេខកូដគ្រឿង....."
							:label="$t('search')"
							@keydown.enter="onFilter(filter)"
							v-model="filter.search"
							clearable
							hide-details
						></v-text-field>
					</v-sheet>
					<v-btn
						:loading
						:disabled="loading"
						@click="onFilter(filter)"
						icon="mdi-magnify"
					></v-btn>
					<button
						ref="btnRef"
						class="d-none"
						@click="onFilter(filter)"
					></button>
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
			<!--</editor-fold>-->
			
			<template #item.customerId="{value}">
				<LogicCustomer
					:id="value"
					#default="{color, group, customerName, phone}"
				>
					<div class="d-flex flex-column">
						<div :class="`text-${color}`">{{ group }}</div>
						<div class="font-weight-bold">{{ customerName }}</div>
						<div
							v-if="phone"
							class="text-caption"
						>{{ phone }}
						</div>
					</div>
				</LogicCustomer>
			</template>
			<template #item.parent="{item}">
				<JewelryComplementParent :item/>
			</template>
			
			<template #item.description="{value}">
				<UtilNoteView
					:note="value"
					:width="200"
					:height="75"
				/>
			</template>
			<template #item.complement="{item}">
				<JewelryComplementChild :item/>
			</template>
			
			<template #item.cast="{item}">
				<JewelryComplementCast
					v-if="item.castStatus"
					:item
				/>
				<!--				<template v-if="item.castStatus">-->
				<!--					<div class="d-flex ga-2 align-center">-->
				<!--						<UtilPhotos :src="item.castPhotoUrls"/>-->
				<!--						<v-sheet width="150">-->
				<!--							<LogicCastColor-->
				<!--								:status="item.castStatus"-->
				<!--								#="{color}"-->
				<!--							>-->
				<!--								<v-chip-->
				<!--									class="font-weight-bold"-->
				<!--									:color="color"-->
				<!--								>-->
				<!--									{{ item.castRemark }}-->
				<!--								</v-chip>-->
				<!--							</LogicCastColor>-->
				<!--							{{ item.castEntryNumber }}-->
				<!--							<div class="d-flex align-center">-->
				<!--								<CastUtilStatus-->
				<!--									:value="item.castStatus"-->
				<!--									class="d-flex mt-1"-->
				<!--								/>-->
				<!--								<v-btn-->
				<!--									v-if="item.castStatus == 'wax' && useAuthCheck('view_check_casting')"-->
				<!--									color="error"-->
				<!--									size="x-small"-->
				<!--									@click="openAction(item, 'removeCast')"-->
				<!--									prepend-icon="mdi-close"-->
				<!--								>{{ $t('remove') }}-->
				<!--								</v-btn>-->
				<!--							</div>-->
				<!--						</v-sheet>-->
				<!--					</div>-->
				<!--				</template>-->
				<!--				<v-chip-->
				<!--					size="small"-->
				<!--					class="font-weight-bold"-->
				<!--					color="warning"-->
				<!--					:text="$t('noData')"-->
				<!--					append-icon="mdi-sync-alert"-->
				<!--					v-else-->
				<!--				/>-->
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
			
			<template #item.updatedByProfile="{item}">
				<UtilCreateUpdateMerge
					:created-at="item.createdAt"
					:created-by-profile="item.createdByProfile"
					:updated-at="item.updatedAt || ''"
					:updated-by-profile="item.updatedByProfile"
				/>
			</template>
			<template #item.action="{item}">
				<v-icon
					v-if="item.isLocked"
					color="grey"
				>mdi-lock
				</v-icon>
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
			</template>
			<template #bottom>
				<v-divider/>
				<div class="d-flex text-body-2 align-center justify-end pa-2 ga-2 py-1">
					<div>{{ $t('itemsPerPageText') }}:</div>
					<v-sheet width="95">
						<v-select
							v-model="itemPerPage"
							variant="outlined"
							density="compact"
							hide-details
							:items="[15,25,30,50,100]"
							@update:model-value="handlerPagination({limit: $event})"
						/>
					</v-sheet>
					<v-btn
						:disabled="currentPage ===  1"
						density="comfortable"
						icon="mdi-arrow-left"
						variant="tonal"
						rounded
						@click="movePage(false)"
					></v-btn>
					
					<div class="mx-2 text-caption">
						{{ $t('pageNumber') }} {{ pagination?.page }} - {{ pagination?.totalPage }} of
						{{ pagination?.totalRecord }}
					</div>
					
					<v-btn
						:disabled="pagination?.page === pagination?.totalPage || pagination?.totalPage === 1"
						density="comfortable"
						icon="mdi-arrow-right"
						variant="tonal"
						rounded
						@click="movePage(true)"
					></v-btn>
				</div>
			</template>
		</v-data-table-server>
	</UtilTableServer>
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
			v-model="dialog.value"
			persistent
			width="auto"
		>
			<EntryFormAddComplement
				v-bind="selectedItem"
				@close="dialog.value = false"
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
						{{ $t('remove') }}? {{ selectedItem?.complement?.code }}<br>
					</template>
					
					<template v-slot:actions>
						<v-btn @click="dialog.value = false">
							{{ $t('cancel') }}
						</v-btn>
						
						<v-btn
							@click="removeCast"
							:loading="dialog.loading"
							:disabled="dialog.loading"
						>
							{{ $t('confirm') }}
						</v-btn>
					</template>
				</v-banner>
			</v-card>
			<JewelryFormAdd
				:edit="selectedItem?.complement"
				@close="(result) => {
					if(result) {
					}
					dialog.value = false;
				}"
				v-if="dialog.type == 'edit'"
			/>
			<JewelryFormCancel
				:edit="selectedItem?.complement"
				@close="(result) => {
					if(result) {
					}
					dialog.value = false;
				}"
				v-if="dialog.type == 'delete'"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>