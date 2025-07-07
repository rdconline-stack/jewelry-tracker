<script
	setup
	lang="ts"
>
import {
	JewelryComplementConfirmRemoveWax,
	JewelryComplementMergeIntoEntry,
	JewelryFormDelete,
	JewelryFormReturn
} from "#components";
import type {Pagination} from "~/types/pagination";

const filter = ref<any>({
	isDeleted: false,
	isComplement: true,
	isFinished: false,
	status: null,
	search: null,
})
const itemsPerPage = ref(25);
const currentPage = ref(1);
const loading = ref(false);

const items = ref<any[]>([]);
const paginationObject = ref<Pagination>()

const fetchData = async () => {
	loading.value = true;
	const {records, pagination} = await useJewelry().list({
		page: currentPage.value,
		limit: itemsPerPage.value,
		...filter.value,
	})
	if (records) {
		items.value = records;
	}
	if (pagination) {
		paginationObject.value = pagination;
	}
	loading.value = false;
}

const onFilter = () => {
	currentPage.value = 1
	fetchData()
}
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
const headers = ref<readonly any[]>([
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
const selectedItem = ref<any>();

const dialog = ref(false);
const componentPickable = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})

const userState = ref<'created' | 'updated'>('updated');

const switchNote = ref<'description' | 'activityNote'>('activityNote');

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
		onFilter()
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
	fetchData()
})
</script>

<template>
	
	
	<v-data-table-virtual
		density="comfortable"
		:headers
		:loading
		:height="$vuetify.display.height - 170"
		:items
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
						@update:model-value="onFilter"
					></v-checkbox>
				</div>
				<div>
					<v-btn-toggle
						mandatory
						border
						divided
						:items="status"
						v-model="filter.isFinished"
						@update:model-value="onFilter"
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
						@keydown.enter="onFilter"
						v-model="filter.search"
						clearable
						hide-details
					></v-text-field>
				</div>
				<v-btn
					:loading
					:disabled="loading"
					@click="onFilter"
					icon="mdi-magnify"
				></v-btn>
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
			<div class="d-flex flex-row justify-space-between pb-2 pt-1 px-2">
				<v-spacer/>
				<UtilTablePagination
					@updated="fetchData"
					:pagination="paginationObject"
					v-model:current-page="currentPage"
					v-model:items-per-page="itemsPerPage"
				/>
			</div>
		</template>
	</v-data-table-virtual>
	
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