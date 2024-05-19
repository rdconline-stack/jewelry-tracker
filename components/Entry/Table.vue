<script setup lang="ts">

import type {Action} from "~/types/action";
import type {Pagination} from "~/types/pagination";
import type {Header} from "~/types/type";

const filter = useState('entryFilter');
const loading = useState('entryLoading', () => false);
const headers = ref<Header[]>(
	[
		{
			title: $t('index'),
			align: 'start',
			sortable: false,
			key: 'index'
		},
		{
			title: $t('entryNumber'),
			sortable: false,
			key: 'id',
			align: 'start'
		},
		{
			title: $t('createdBy'),
			key: 'createdBy',
			align: 'start',
			sortable: false,
		},
		{
			title: $t('createdAt'),
			key: 'createdAt',
			align: 'start',
			sortable: false,
		},
		{
			title: $t('jeweller'),
			key: 'jewellerIds',
			align: 'end',
			sortable: false,
		},
		{
			title: $t('photo'),
			key: 'photoUrls',
			align: 'center',
			sortable: false
		},
		{
			title: $t('material'),
			key: 'materialCode',
			align: 'center',
			sortable: false
		},
		{
			title: $t('weight'),
			key: 'weightInit',
			align: 'start',
			sortable: false
		},
		{
			title: $t('status'),
			key: 'totalProgress',
			align: 'center',
			sortable: false
		},
		{
			title: '',
			key: 'action',
			align: 'end',
			sortable: false
		},
	]
);
const itemsPerPage = ref(25);
const serverPagination = ref<Pagination | any>({});
const serverItems = ref<any[]>([]);
const serverSummary = ref<any>({});
const entryCategoryMap = await useEntryCategory().map();
const selectedItem = ref<any>(null);
const dialog = shallowRef<any>({
	graph: false,
	accessory: false,
	return: false,
	swipe: false,
	remove: false,
	spare: false,
	addWeight: false,
	note: false,
	jewelry: false,
	cancelClosed: false,
	print: false,
})
const dialogRemove = ref(false);
const dialogAddWeightItem = ref(false);
const dialogJewelry = ref(false);

const actions: Action[] = [
	
	{
		title: $t('print'),
		icon: 'mdi-printer',
		disableState: 'isClosed',
		coverState: 'isClosed',
		onChange(item: any) {
			selectedItem.value = item;
			dialog.value = {
				print: true
			}
		}
	},
	{
		title: $t('chart') + ' ' + $t('progress'),
		icon: 'mdi-fence',
		disableState: 'isClosed',
		coverState: 'isClosed',
		onChange(item: any) {
			selectedItem.value = item;
			dialog.value = {
				graph: true
			}
		}
	},
	{
		title: $t('table') + ' ' + $t('remark'),
		icon: 'mdi-swap-vertical-variant',
		disableState: 'isClosed',
		coverState: 'isClosed',
		onChange(item: any) {
			selectedItem.value = item;
			dialog.value = {
				note: true
			}
		}
	},
	{
		title: `${$t('add')} | ${$t('return')} ${$t('entry')}`,
		icon: 'mdi-swap-vertical-circle',
		disableState: 'isClosed',
		coverState: 'isClosed',
		onChange(item: any) {
			selectedItem.value = item;
			dialog.value = {
				accessory: true
			};
		}
	},
	{
		title: `${$t('set')} ${$t('jeweller')}  ${$t('entry')}`,
		icon: 'mdi-account-multiple',
		disableState: 'isClosed',
		coverState: 'isClosed',
		onChange(item: any) {
			selectedItem.value = item;
			dialog.value = {
				jeweller: true
			};
		}
	},
	// {
	// 	title: 'ដកគ្រឿងចេញ',
	// 	icon: 'mdi-transfer',
	// 	disableState: 'isClosed',
	// 	coverState: 'isClosed',
	// 	onChange(item: any) {
	// 		selectedItem.value = item;
	// 		dialogRemove.value = true;
	// 	}
	// },
	{
		title: $t('jewelryUpsert'),
		icon: 'mdi-transit-connection-horizontal',
		disableState: 'isClosed',
		coverState: 'isClosed',
		onChange(item: any) {
			selectedItem.value = item;
			dialogJewelry.value = true;
		}
	},
	// {
	// 	title: 'បន្ថែមទម្ងន់គ្រឿងលើកញ្ចប់',
	// 	icon: 'mdi-tooltip-check-outline',
	// 	disableState: 'isClosed',
	// 	coverState: 'isClosed',
	// 	onChange(item: any) {
	// 		selectedItem.value = item;
	// 		dialog.value = {
	// 			addWeight: true
	// 		};
	// 	}
	// },
	{
		title: $t('spareEntry'),
		icon: 'mdi-text-box-minus-outline',
		disableState: 'isClosed',
		coverState: 'isClosed',
		onChange(item: any) {
			selectedItem.value = item;
			dialog.value = {
				spare: true
			};
		}
	},
	{
		title: $t('closeEntry'),
		icon: 'mdi-tooltip-check-outline',
		enableState: 'isClosable',
		coverState: 'isClosed',
		onChange(item: any) {
			navigateTo(`/entry/close?id=${item.id}`)
			selectedItem.value = item;
		}
	},
	{
		title: $t('returnClosedEntry'),
		icon: 'mdi-tooltip-check-outline',
		coverState: 'isClosable',
		showState: 'isClosed',
		enableState: 'isClosed',
		onChange(item: any) {
			dialog.value = {
				cancelClosed: true
			};
			selectedItem.value = item;
		}
	}
];
const print = () => {
	dialog.value = {
		print: true
	}
}
const getTotalProgress = (finished: number, total: number) => {
	return (finished / total) * 100;
}
const progressColor = (percent: number) => {
	if (percent < 40) {
		return 'error';
	}
	if (percent < 55) {
		return 'warning'
	}
	if (percent < 90) {
		return 'orange-lighten-2';
	}
	return 'green'
};
const loadItems = async () => {
	loading.value = true;
	const {records, pagination, summary} = await useEntry().list(filter.value || {})
	if (records) {
		serverItems.value = records || [];
	}
	if (serverPagination) {
		serverPagination.value = pagination;
	}
	if (summary) {
		serverSummary.value = summary;
	}
	loading.value = false;
}
const cancelClosedEntry = async () => {
	const data = await useEntry().toggleCloseProgress({
		entryId: selectedItem.value.id,
		isClosed: false,
	});
	if (data) {
		dialog.value = {
			cancelClosed: false
		};
		await loadItems();
	}
}
const handlerPagination = (event: any) => {
	filter.value = useUtil().handlePageChange(event, filter.value);
	loadItems();
}
const closeDialog = (event: any) => {
	if (event) {
		loadItems();
	}
	dialog.value = {
		graph: false,
		accessory: false,
		return: false,
		swipe: false,
		remove: false,
		spare: false,
		addWeight: false,
		note: false,
		jewelry: false,
	}
}
onMounted(() => {
	watchEffect(() => {
		if (filter.value) {
			loadItems();
		}
	});
})
</script>

<template>
	<div>
		<v-data-table-server
			hover
			fixed-header
			fixed-footer
			:headers="headers"
			:items="serverItems"
			:loading="loading"
			:height="$vuetify.display.height-190"
			:itemsPerPage="itemsPerPage"
			:itemsLength="serverPagination.totalRecord || 0"
			:itemsPerPageText="$t('itemsPerPageText')"
			@update:itemsPerPage="handlerPagination({limit: $event})"
			@update:page="handlerPagination({page: $event})"
			@update:sortBy="handlerPagination({sortBy: $event})"
		>
			<template #loading>
				<v-skeleton-loader type="table-row@2"></v-skeleton-loader>
			</template>
			<!--      @update:options="loadItems"-->
			<template #item.id="{item}">
				<v-badge
					floating
					color="primary"
					v-model="item.isClosed"
					icon="mdi-check-all"
				>
					<div>{{ item.entryNumber }}</div>
				</v-badge>
				<br>
				<LabelCategory
					:id="item.categoryId"
					size="small"
				/>
			</template>
			<template #item.createdAt="{value}">
				<UtilDateView
					:date="value"
					format="DD/MM/YYYY hh:mm a"
					:show-day="true"
				/>
			</template>
			<template #item.createdBy="{item}">
				<UtilUser
					:first-name="item.createdByProfile?.firstname || ''"
					:last-name="item.createdByProfile?.lastname || ''"
					:avatar-url="item.createdByProfile?.coverbackground || ''"
				/>
			</template>
			<template #item.photoUrls="{value}">
				<div class="d-flex justify-center pa-1">
					<UtilPhotos
						v-if="value"
						:src="value.split(';')"
					/>
				</div>
			
			</template>
			<template #item.jewellerIds="{item}">
				<div class="d-flex justify-end" v-if="item.jewellerIds && item.jewellerIds.length">
					<LabelStaff
						:staffs="item.jewellerIds"
					/>
				</div>
			</template>
			<template #item.detail="{item}">
				<v-dialog width="auto">
					<template #activator="{props}">
						<v-btn
							variant="text"
							append-icon="mdi-information-variant"
							v-bind="props"
						>
							Detail
						</v-btn>
					</template>
					<template #default="{isActive}">
						<v-card width="1000">
							<v-card-title class="text-body-2">{{ item.entryNumber }}</v-card-title>
							<v-divider></v-divider>
							<v-card-text class="pa-1">
								<JewelryTableDetailByEntry
									:items="item"
									:height="550"
								/>
							</v-card-text>
							<v-divider></v-divider>
							<v-card-actions>
								<v-btn
									@click="()=>{
                                          isActive.value = false
                                     }"
									variant="text"
									color="warning"
									text="close"
								></v-btn>
							</v-card-actions>
						</v-card>
					</template>
				</v-dialog>
			</template>
			<template #item.materialCode="{item}">
				<UtilMaterialView
					v-if="entryCategoryMap[item.categoryId]?.isMaterialStrict"
					:code="item.materialCode"
					:level="item.netLevel"
				/>
				<span v-else>N/A</span>
			</template>
			<template #item.weightInit="{item}">
				<EntryWeight
					:init="item.weightInit"
					:spare="item.weightSpare"
					:added="item.weightAdded"
					:jeweller="item.weightJeweller"
					:remaining="item.weightRemaining"
					:update="item.weightUpdate"
					:is-balance="false"
				/>
			</template>
			<template #item.totalProgress="{item}">
				<div>
					<v-progress-linear
						:color="progressColor(getTotalProgress(item.totalProgress, item.totalCount))"
						:model-value="getTotalProgress(item.totalProgress, item.totalCount)"
					></v-progress-linear>
					({{ item.totalProgress }}/{{ item.totalCount }})
				</div>
			</template>
			<template #item.action="{item}">
				<UtilActions
					:item="item"
					:lists="actions"
				>
				</UtilActions>
			</template>
			
			<template #no-data>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</template>
		</v-data-table-server>
		<div v-if="dialog">
			<v-dialog
				v-model="dialog.graph"
				width="auto"
				persistent
				no-click-animation
			>
				<EntryGraph
					:item="selectedItem"
					@close="closeDialog"
				/>
			</v-dialog>
			<v-dialog
				v-model="dialog.note"
				width="auto"
				persistent
			>
				<EntryNote
					:item="selectedItem"
					@close="closeDialog"
				/>
			</v-dialog>
			<v-dialog
				v-model="dialog.accessory"
				width="auto"
				persistent
				no-click-animation
			>
				<EntryAccessory
					:item="selectedItem"
					@close="closeDialog"
				/>
			</v-dialog>
			<v-dialog
				width="auto"
				v-model="dialog.jeweller"
				persistent
			>
				<EntryFormUpsertJeweller
					:entry="selectedItem"
					@close="closeDialog"
				/>
			</v-dialog>
			<v-dialog
				v-model="dialog.return"
				width="auto"
				persistent
				no-click-animation
			>
				<EntryReturnMaterial
					:item="selectedItem"
					@close="closeDialog"
				/>
			</v-dialog>
			<v-dialog
				v-model="dialog.spare"
				width="auto"
				persistent
			>
				<EntrySpare
					:item="selectedItem"
					@close="closeDialog"
				/>
			</v-dialog>
			<v-dialog
				width="auto"
				persistent
				v-model="dialog.cancelClosed"
			>
				<UtilAskToDelete
					v-if="selectedItem"
					:text="`${$t('areYouSure')} ${$t('return')} ? ${selectedItem?.entryNumber}`"
					@disprove.prevent="closeDialog"
					@confirm="cancelClosedEntry"
				/>
			</v-dialog>
			<v-dialog
				width="auto"
				persistent
				v-model="dialog.print"
			>
				<PrintEntry
					:item="selectedItem"
					@close="closeDialog"
				></PrintEntry>
			</v-dialog>
		</div>
		<!--		<div>-->
		<!--			<v-dialog-->
		<!--				v-if="dialogSwipe"-->
		<!--				width="auto"-->
		<!--				v-model="dialogSwipe"-->
		<!--				persistent-->
		<!--			>-->
		<!--				<EntrySwipe/>-->
		<!--			</v-dialog>-->
		<!--		</div>-->
		<div>
			<v-dialog
				v-if="dialogRemove"
				v-model="dialogRemove"
				width="auto"
				persistent
			>
				<EntryDetailList
					:item="selectedItem"
					@close="dialogRemove=false"
				/>
			</v-dialog>
		</div>
		
		<div>
			<v-dialog
				v-if="dialogAddWeightItem"
				v-model="dialogAddWeightItem"
				width="auto"
				persistent
			>
				<EntryAddWeightByItem
					:item="selectedItem"
					@close="() => {
                                         dialogAddWeightItem = false;
                                }"
				/>
			</v-dialog>
		</div>
		
		<div>
			<v-dialog
				v-if="dialogJewelry"
				v-model="dialogJewelry"
				persistent
			>
				<EntryFormUpsertJewelry
					:item="selectedItem"
					@close="dialogJewelry=false"
				/>
			</v-dialog>
		</div>
	</div>
</template>

<style scoped>

</style>