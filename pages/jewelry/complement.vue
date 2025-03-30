<script
	setup
	lang="ts"
>
import type {Header} from '~/types/type';
import {
	JewelryComplementConfirmRemoveWax,
	JewelryComplementMergeIntoEntry,
	JewelryFormAdd,
	JewelryFormDelete,
	JewelryFormReturn
} from "#components";

const filter = ref<any>({
	isDeleted: false,
	isComplement: true,
	isFinished: false,
	status: null,
	search: null,
})
const status = ref<any[]>([
	{
		title: $t('unmerged'),
		value: false,
		icon: 'mdi-lock-pattern',
		color: 'error'
	},
	{
		title: $t('merged'),
		value: true,
		icon: 'mdi-checkbox-multiple-marked-circle-outline',
		color: 'success'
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
		width: 160,
		fixed: true
	},
	{
		title: $t('complementResource'),
		key: 'cast',
		align: 'center',
		sortable: false,
		width: 210
	},
	{
		title: $t('entryInfo'),
		key: 'entryInfo',
		width: 200,
		align: 'center',
		sortable: false,
	},
	{
		title: $t('createdBy'),
		key: 'byProfile',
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
const itemPerPage = ref(25);
const selectedItem = ref<any>();

const dialog = ref(false);
const componentPickable = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})

const btnRef = ref();
const userState = ref<'created' | 'updated'>('updated');

const switchNote = ref<'description' | 'activityNote'>('activityNote');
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
const onEdit = (item: any) => {
	componentPickable.value = JewelryFormAdd
	eventAndProp.value = {
		event: {
			close: closeDialog
		},
		prop: {
			edit: item
		}
	}
	dialog.value = true
}
const onDelete = (item: any) => {
	componentPickable.value = JewelryFormDelete
	eventAndProp.value = {
		event: {
			close: closeDialog
		},
		prop: {
			item,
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

const onReturn = (item: any) => {
	componentPickable.value = JewelryFormReturn
	eventAndProp.value = {
		event: {
			close: closeDialog
		},
		prop: {
			item
		}
	}
	dialog.value = true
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
			:height="$vuetify.display.height - 163"
			:items
			:items-length="pagination?.totalRecords || 0"
			:items-per-page-text="$t('itemsPerPageText')"
			fixed-header
			hover
		>
			<!--<editor-fold desc="Table Feature">-->
			<template #top>
				<div class="pa-2 d-flex flex-row align-center ga-2">
					<div>
						<v-checkbox
							class="font-weight-bold"
							color="indigo"
							hide-details
							density="compact"
							:label="$t('deleted')"
							v-model="filter.isDeleted"
							@update:model-value="onFilter(filter)"
						></v-checkbox>
					</div>
					<div>
						<v-btn-toggle
							mandatory
							border
							divided
							:items="status"
							v-model="filter.isFinished"
							@update:model-value="onFilter(filter)"
						>
							<v-btn
								v-for="st in status"
								:append-icon="st.icon"
								:color="st.color"
								:value="st.value"
							>
								{{ st.title }}
							</v-btn>
						</v-btn-toggle>
					</div>
					<div>
						<v-text-field
							width="250"
							class="font-weight-bold"
							placeholder="លេខកូដគ្រឿង....."
							:label="$t('search')"
							@keydown.enter="onFilter(filter)"
							v-model="filter.search"
							clearable
							hide-details
						></v-text-field>
					</div>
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
				<UtilLoading/>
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
			<template #header.description>
				<v-btn-toggle
					density="compact"
					border
					divided
					mandatory
					v-model="switchNote"
				>
					<v-btn value="activityNote">Activity</v-btn>
					<v-btn value="description">Description</v-btn>
				</v-btn-toggle>
			</template>
			<template #item.description="{item}">
				<UtilNoteView
					:note="item[switchNote]"
					:width="240"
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
			<template #header.entryInfo="{column}">
				<b
					v-if="filter.isDeleted && !filter.isFinished"
					class="text-error"
				>
					{{ $t('reasonToDelete') }}
				</b>
				<span v-else>{{ column.title }}</span>
			</template>
			<template #item.entryInfo="{ item }">
				<JewelryComplementEntry
					v-if="item.entryId && !item.isDeleted"
					@click-to-merge="mergeJewelry(item)"
					:item
				/>
				<div
					class="font-weight-bold text-error"
					v-else-if="item.stepProduction !== 'MERGED' && !item.isDeleted"
				>
					ត្រូវការបញ្ជីដើម្បីផ្គុំ
				</div>
				<div
					class="d-flex flex-row align-center ga-1"
					v-else-if="item.stepProduction !== 'MERGED' && item.isDeleted"
				>
					<UtilImage
						:src="item.activityAvatarUrl"
						:height="70"
					/>
				</div>
			</template>
			<template #header.byProfile>
				<div>
					<v-btn-toggle
						density="compact"
						border
						mandatory
						v-model="userState"
					>
						<v-btn
							value="created"
							:text="$t('create')"
						/>
						<v-btn
							value="updated"
							:text="$t('update')"
						/>
					</v-btn-toggle>
				</div>
			</template>
			<template #item.byProfile="{item}">
				<UtilUserCreatedByProfile
					v-if="item[userState+'ByProfile']"
					:item="item[userState+'ByProfile']"
					:date="item[userState+'At']"
				/>
			</template>
			<template #item.action="{item}">
				<div class="d-flex flex-row align-center justify-end">
					<v-icon
						v-if="item.isLocked"
						icon="mdi-lock-alert-outline"
						color="warning"
					/>
					<div
						class="text-error"
						v-if="item.isDeleted && !useMenu().checkKey('jewelry:restore-work')  && item.manufacturingStageStatus !== 'MERGED'"
					>{{ $t('deleted') }}
					</div>
					<v-btn
						v-if="
							item.isDeleted
								&& useMenu().checkKey('jewelry:restore-work')
								&& item.manufacturingStageStatus !== 'MERGED'
								&& item.manufacturingStageStatus !== 'BROKEN'
						"
						rounded
						variant="flat"
						color="indigo"
						:text="$t('return')"
						append-icon="mdi-restore"
						@click="onReturn(item)"
					></v-btn>
					<v-btn
						v-if="useMenu().checkKey('jewelry:can-cancel') && !item.isDeleted && !item.isLocked"
						append-icon="mdi-delete-circle-outline"
						color="error"
						@click="onDelete(item)"
						class="border-b"
						rounded
						variant="tonal"
					>
						{{ $t('delete') }}
					</v-btn>
				</div>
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