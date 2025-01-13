<script
	setup
	lang="ts"
>
import type {Header} from '~/types/type';
import {JewelryComplementConfirmRemoveWax, JewelryComplementMergeIntoEntry} from "#components";

const filter = ref<any>({
	status: null,
	isComplement: true,
	isFinished: false,
	search: null,
})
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
		width: 180,
		align: 'center',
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
const selectedItem = ref<any>();

const dialog = ref(false);
const componentPickable = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})

const btnRef = ref()

// const openAction = async (item: ItemType, type: 'merge' | 'delete' | 'removeCast' | 'edit') => {
// 	dialog.value.loading = false;
// 	dialog.value.message = '';
// 	if (type == 'merge') {
// 		overlay.value = true;
// 		const entry = await useEntry().findById({entryId: item.entryId});
// 		const details = await useEntry().detail({entryId: item.entryId});
// 		const parentItem = details.find(dt => dt.jewelryCode === item.parentCode);
// 		overlay.value = false;
// 		selectedItem.value = {
// 			complement: item,
// 			entry,
// 			parentItem
// 		};
// 	} else {
// 		selectedItem.value = {
// 			complement: item,
// 			entry: null,
// 			parentItem: null
// 		};
// 	}
// 	dialog.value.value = true;
// 	dialog.value.type = type;
//
// }

const onCast = (item: any) => {
	selectedItem.value = item;
	if (selectedItem.value) {
		switch (selectedItem.value.castStatus) {
			case 'wax':
				componentPickable.value = JewelryComplementConfirmRemoveWax;
				eventAndProp.value = {
					prop: {
						item: selectedItem.value
					},
					event: {
						close: closeDialog
					}
				}
				dialog.value = true
				
				break;
			case 'cast':
				navigateTo({
					name: `cast-detail-id`,
					params: {
						id: selectedItem.value.castId,
					}
				})
				break;
		}
		console.log('on cast event!', selectedItem.value.castStatus)
	}
}
const mergeJewelry = (selectedItem: any) => {
	componentPickable.value = JewelryComplementMergeIntoEntry;
	eventAndProp.value = {
		prop: {
			item: selectedItem
		},
		event: {
			close: closeDialog
		}
	}
	dialog.value = true
}
const closeDialog = (event: any) => {
	if (event) {
		btnRef.value.click()
	}
	dialog.value = false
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
					:note="value || ''"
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
					@click-cast="onCast(item)"
				/>
				<div v-else>
					<span class="text-error font-weight-bold">មិនទាន់ចាប់ពុម្ភ</span>
				</div>
			
			</template>
			<template #item.entryInfo="{ item }">
				<JewelryComplementEntry
					@click-to-merge="mergeJewelry(item)"
					v-if="item.entryId"
					:item
				/>
				<div
					class="font-weight-bold text-error"
					v-else
				>
					ត្រូវការបញ្ជីដើម្បីផ្គុំ
				</div>
				<!--				<div-->
				<!--					class="d-flex flex-column align-baseline ga-1 py-2"-->
				<!--				>-->
				<!--					<LogicEntryCategory-->
				<!--						v-if="item.entryCategoryId"-->
				<!--						:id="parseInt(item.entryCategoryId)"-->
				<!--						#="{icon,color,title}"-->
				<!--					>-->
				<!--						{{ item.entryNumber }}-->
				<!--						<v-chip-->
				<!--							size="small"-->
				<!--							label-->
				<!--							variant="tonal"-->
				<!--							:text="title"-->
				<!--							:color="color"-->
				<!--							:prepend-icon="icon"-->
				<!--						/>-->
				<!--						<v-btn-->
				<!--							v-if="item.castStatus == 'cut'"-->
				<!--							@click="openAction(item, 'merge')"-->
				<!--							variant="elevated"-->
				<!--							size="small"-->
				<!--							:text="$t('merge')"-->
				<!--							color="primary"-->
				<!--							append-icon="mdi-merge"-->
				<!--							class="font-weight-bold"-->
				<!--						/>-->
				<!--					</LogicEntryCategory>-->
				<!--					<v-chip-->
				<!--						size="small"-->
				<!--						class="font-weight-bold"-->
				<!--						color="warning"-->
				<!--						:text="$t('noData')"-->
				<!--						v-if="!item.entryCategoryId"-->
				<!--						append-icon="mdi-sync-alert"-->
				<!--					/>-->
				<!--				</div>-->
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
				<!--				<v-icon-->
				<!--					v-if="item.isLocked"-->
				<!--					color="grey"-->
				<!--				>mdi-lock-->
				<!--				</v-icon>-->
				<!--				<v-btn-->
				<!--					@click="openAction(item, 'delete')"-->
				<!--					variant="text"-->
				<!--					:title="$t('delete')"-->
				<!--					icon="mdi-delete"-->
				<!--					color="error"-->
				<!--					class="font-weight-bold"-->
				<!--					:disabled="item.isLocked"-->
				<!--				/>-->
				<!--				<v-btn-->
				<!--					@click="openAction(item, 'edit')"-->
				<!--					variant="text"-->
				<!--					:title="$t('edit')"-->
				<!--					icon="$edit"-->
				<!--					class="font-weight-bold"-->
				<!--				/>-->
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
	
	<!--	<div>-->
	<!--		<v-dialog-->
	<!--			v-model="dialog.value"-->
	<!--			persistent-->
	<!--			width="auto"-->
	<!--		>-->
	<!--			<EntryFormAddComplement-->
	<!--				v-bind="selectedItem"-->
	<!--				@close="dialog.value = false"-->
	<!--				v-if="dialog.type == 'merge'"-->
	<!--			/>-->
	<!--			<JewelryFormAdd-->
	<!--				:edit="selectedItem?.complement"-->
	<!--				@close="(result) => {-->
	<!--					if(result) {-->
	<!--					}-->
	<!--					dialog.value = false;-->
	<!--				}"-->
	<!--				v-if="dialog.type == 'edit'"-->
	<!--			/>-->
	<!--			<JewelryFormCancel-->
	<!--				:edit="selectedItem?.complement"-->
	<!--				@close="(result) => {-->
	<!--					if(result) {-->
	<!--					}-->
	<!--					dialog.value = false;-->
	<!--				}"-->
	<!--				v-if="dialog.type == 'delete'"-->
	<!--			/>-->
	<!--		</v-dialog>-->
	<!--	</div>-->
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentPickable"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>