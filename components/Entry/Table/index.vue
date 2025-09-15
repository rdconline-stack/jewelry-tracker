<script
	setup
	lang="ts"
>

import type {ActionEntry} from "~/types/action";
import type {Pagination} from "~/types/pagination";
import {
	EntryAccessory,
	EntryClone,
	EntryCloseForm,
	EntryDeleted,
	EntryFilterDeep,
	EntryFormUpsertJeweller,
	EntrySpare,
	PrintEntry,
	UtilAskToDelete,
	UtilTransactionNote
} from "#components";

const {replace} = useRouter()
const emit = defineEmits<{
	(e: 'switch', filter: any): void
}>()

const categoryId = inject<any>('entry-category-id')


const filter = defineModel<any>(
	'filter',
	{
		default: {
			status: 'in_progress',
			onlyMe: false,
			searchBy: 'multi',
			dateFilter: null,
			isStatement: null,
			startDate: null,
			endDate: null,
			entryNumber: null,
			orderBy: 'created_at',
			orderDir: 'desc'
		}
	}
);
const loading = ref(false);

const headers: readonly any[] =
	[
		{
			title: $t('index'),
			align: 'start',
			sortable: false,
			key: 'index',
			width: 20
		},
		{
			title: $t('entryNumber') + '/' + $t('cast'),
			sortable: false,
			key: 'id',
			align: 'start',
			width: 150
		},
		{
			title: $t('createdBy'),
			key: 'createdBy',
			align: 'center',
			sortable: false,
			width: 200
		},

		{
			title: $t('jeweller'),
			key: 'jewellerIds',
			align: 'center',
			sortable: false,
		},
		{
			title: $t('photo'),
			key: 'photoUrls',
			align: 'center',
			sortable: false,
			width: 100
		},
		{
			title: $t('material'),
			key: 'materialCode',
			align: 'center',
			sortable: false,
			width: 60
		},
		{
			title: $t('weight'),
			key: 'weightInit',
			align: 'center',
			sortable: false,
		},
		{
			title: $t('debris'),
			key: 'debrisPercent',
			align: 'center',
			sortable: false,
			width: 150
		},
		{
			title: $t('accept') + $t('jw'),
			key: 'totalProgress',
			align: 'center',
			sortable: false,
		},
		{
			title: $t('status'),
			key: 'status',
			align: 'center',
			sortable: false,
			width: 180
		},
		{
			title: '',
			key: 'action',
			align: 'end',
			sortable: false,
			width: 50
		},

	];

const itemsPerPage = ref(15);
const currentPage = ref(1);
const serverPagination = ref<Pagination>();
const serverItems = ref<any[]>([]);
const serverSummary = ref<any>({});
const counted = ref<any>();
const selectedItem = ref<any>();

const dialogComponent = shallowRef();
const dialog = ref(false);
const isFullscreen = ref(false);

const dynamicPropsAndEvents = shallowRef<any>({
	props: {},
	events: {}
});
const actions: ActionEntry<any>[] = [
	{
		title: $t('print'),
		icon: 'mdi-printer',
		enable() {
			return true
		},
		disable(): boolean {
			return false
		},
		onChange(item: any) {
			dynamicPropsAndEvents.value = {
				props: {
					item,
					printOnly: !item.isClosed,
					showClose: true
				},
				events: {close: closeDialog}
			}
			dialogComponent.value = PrintEntry;
			dialog.value = true;
		}
	},
	{
		title: $t('acceptReturn'),
		icon: 'mdi-arrow-left-bottom',
		enable(item: any) {
			return item.status == 'in_progress';
		},
		disable(): boolean {
			return !useMenu().checkKey('entry:clone')
		},
		onChange(item: any) {
			dialogComponent.value = EntryClone;
			dynamicPropsAndEvents.value = {
				props: {
					entry: item,
				},
				events: {
					close: (event: any) => {
						if (event) {
							filter.value.entryNumber = event
							onFilter()
						}
						dialog.value = false;
					}
				}
			}
			isFullscreen.value = true
			if (item) dialog.value = true;
		}
	},

	{
		title: $t('table') + ' ' + $t('remark'),
		icon: 'mdi-swap-vertical-variant',
		enable() {
			return true
		},
		disable(): boolean {
			return false
		},
		onChange(item: any) {
			dialogComponent.value = UtilTransactionNote;
			selectedItem.value = item
			dynamicPropsAndEvents.value = {
				props: {
					serviceId: item.id,
					serviceType: 'entry',
					minusHeight: 350
				},
				events: {close: closeDialog}
			}
			dialog.value = true;
		}
	},
	{
		title: $t('detail') + $t('entry'),
		icon: 'mdi-navigation',
		color: 'warning',
		enable() {
			return true
		},
		disable(): boolean {
			return false
		},
		onChange(item: any) {
			navigateTo({

				name: 'entry-detail-id',
				params: {
					id: item.id
				}
			})
		}
	},
	{
		title: `${$t('add')} | ${$t('return')} ${$t('weight')}`,
		icon: 'mdi-swap-vertical-circle',
		enable(item: any) {
			return !(item.isClosed || item.status == 'deleted')
		},
		disable(item: any, category?: any): boolean {
			return !(category.isRecyclable || category.stage.toLowerCase() === 'setting') || item.isStatement
		},
		onChange(item: any) {
			dynamicPropsAndEvents.value = {
				props: {item},
				events: {
					close: (event: any) => {
						if (event) {
							filter.value.entryNumber = event
							fetchServerItems();
						}
						dialog.value = false;
					}
				}
			}
			dialogComponent.value = EntryAccessory;
			dialog.value = true;
		}
	},
	{
		title: `${$t('set')} ${$t('jeweller')}  ${$t('entry')}`,
		icon: 'mdi-account-multiple',
		enable(item: any) {
			return !(item.isClosed || item.status == 'deleted')
		},
		disable(item: any): boolean {
			return item.isStatement
		},
		onChange(item: any) {
			dynamicPropsAndEvents.value = {
				props: {entry: item},
				events: {close: closeDialog}
			}
			dialogComponent.value = EntryFormUpsertJeweller;
			dialog.value = true;
		}
	},
	{
		title: $t('spareEntry'),
		icon: 'mdi-text-box-minus-outline',
		enable(item: any) {
			return !(item.isClosed || item.isStatement || item.status == 'deleted')
		},
		disable(item: any): boolean {
			return item.isStatement;
		},
		onChange(item: any) {
			dynamicPropsAndEvents.value = {
				props: {item},
				events: {close: closeDialog}
			}
			dialogComponent.value = EntrySpare;
			dialog.value = true;
		}
	},
	{
		title: $t('closeEntry'),
		icon: 'mdi-tooltip-check-outline',
		color: 'success',
		enable(item: any) {
			return item.isClosable && item.status != 'closed'
		},
		disable(item: any, category?: any): boolean {
			return category.isRecyclable
		},
		onChange(item: any) {
			dynamicPropsAndEvents.value = {
				props: {item},
				events: {close: closeDialog}
			}
			dialogComponent.value = EntryCloseForm;
			dialog.value = true;
		}
	},
	{
		title: $t('reviewClosedEntry'),
		icon: 'mdi-tooltip-check-outline',
		enable(item: any) {
			return item.isClosed && item.status == 'closed'
		},
		disable(item: any): boolean {
			return item.isStatement
		},
		onChange(item: any) {
			selectedItem.value = item
			dynamicPropsAndEvents.value = {
				props: {text: `${$t('areYouSure')} ${$t('return')} ? ${item.entryNumber}`},
				events: {disprove: closeDialog, confirm: cancelClosedEntry}
			}
			dialogComponent.value = UtilAskToDelete;
			dialog.value = true;
		}
	},
	{
		title: $t('delete'),
		icon: 'mdi-delete-circle-outline',
		color: 'error',
		enable(item: any) {
			return item.status == 'in_progress'
		},
		disable(item: any): boolean {
			return item.totalProgress > 0
		},
		onChange(item: any) {
			dialogComponent.value = EntryDeleted;
			dynamicPropsAndEvents.value = {
				props: {
					icon: 'mdi-delete-circle-outline',
					item: item,
				},
				events: {
					close: (isDeleted: boolean) => {
						if (isDeleted) {
							fetchServerItems()
						}
						dialog.value = false

					}
				}
			}
			dialog.value = true;
		}
	}
];

const preview = (entry: any) => {
	dialogComponent.value = PrintEntry;
	dynamicPropsAndEvents.value = {
		props: {item: entry, showClose: true},
		events: {close: closeDialog}
	}
	if (entry) dialog.value = true;
}
const dateState = ref<'created' | 'closable' | 'closed'>('created');

const onFilter = () => {
	currentPage.value = 1
	if (!loading.value) fetchServerItems();
}
const resetFilter = () => {
	const defaultFilter = {
		status: 'in_progress',
		onlyMe: false,
		searchBy: 'multi',
		dateFilter: null,
		startDate: null,
		endDate: null,
		isStatement: null,
		entryNumber: null,
		materialCode: null,
		netLevel: null,
		orderBy: 'created_at',
		orderDir: 'desc'
	}
	Object.keys(defaultFilter).forEach((key: string) => {
		filter.value[key] = defaultFilter[key];
	})
	setTimeout(() => {
		onFilter()
	}, 500)
}
const closeDialog = (event: any) => {
	dialog.value = false;
	isFullscreen.value = false
	if (event) {
		fetchServerItems();
	}
}
const fetchServerItems = async () => {
	loading.value = true;
	const {records, pagination, summary, counts} = await useEntry().list({
		limit: itemsPerPage.value,
		page: currentPage.value,
		categoryId: categoryId.value,
		...filter.value,
	})
	if (records) {
		const categoryMap = await useEntryCategory().map();
		serverItems.value = (records || []).map((rc: any) => {
			rc.stage = categoryMap.value[rc.categoryId]?.stage;
			return rc;
		});
	}
	if (serverPagination) {
		serverPagination.value = pagination;
		itemsPerPage.value = serverPagination.value?.limit || itemsPerPage.value;
	}
	if (summary) {
		serverSummary.value = summary;
	}
	if (counts) {
		counted.value = counts;
	}
	loading.value = false;
}
const cancelClosedEntry = async () => {
	const data = await useEntry().toggleCloseProgress({
		entryId: selectedItem.value.id,
		isClosed: false,
	});
	if (data) {
		dialog.value = false
		await fetchServerItems();
	}
}

const routeByEntryId = (entryNumber: string) => {
	emit('switch', entryNumber);
}
const deepFilter = () => {
	dialogComponent.value = EntryFilterDeep;
	dynamicPropsAndEvents.value = {
		events: {
			close: () => {
				dialog.value = false
			},
			search: (event: any) => {
				filter.value = {...filter.value, ...event};
				if (event) {
					onFilter();
				}
				dialog.value = false;
			}
		},
		props: {
			filter: filter.value
		}
	}
	dialog.value = true;

}
const categoryMap = useState<any>('entryCategoryMap');
await callOnce(async () => {
	await useMaterial().listCategory();
})

watch(() => categoryId.value, () => {
	onFilter();
})

onMounted(() => {
	fetchServerItems();
})

</script>

<template>
	<v-data-table-virtual
		hover
		fixed-header
		fixed-footer
		:headers
		:items="serverItems"
		:loading
		:height="$vuetify.display.height-245"
	>
		<template #top>
			<div class="d-flex flex-row align-center ga-1 pr-2">
				<slot
					name="filter"
					:refresh="onFilter"
					:resetFilter="resetFilter"
				></slot>

				<v-spacer/>
				<v-btn
					rounded
					variant="tonal"
					color="accent"
					class="font-weight-bold"
					append-icon="mdi-filter-menu"
					:text=" $t('deepFilter')"
					@click="deepFilter"
				/>
			</div>
			<v-divider/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>

		<template #item.id="{item}">
			<div class="d-flex flex-column align-start py-1 ga-1">
				<v-hover #default="{props, isHovering}"><pre
					@click="preview(item)"
					v-bind="props"
					class="font-weight-bold "
					:class="{'text-decoration-underline cursor-pointer':isHovering}"
				>{{ item.entryNumber }}</pre>
				</v-hover>

				<LabelCategory
					:id="item.categoryId"
					size="small"
				/>
				<div
					class="d-flex flex-row ga-1 text-caption align-center"
					v-if="item.castRemark ||item.castEntryNumber"
				>
					<v-chip
						size="small"
						variant="flat"
						class="font-weight-bold"
						color="primary"
					>{{ item.castRemark }}
					</v-chip>
					<span v-if="item.castEntryNumber">{{ item.castEntryNumber }}</span>
				</div>
				<div v-if="item.isStatement">
					<v-chip
						v-if="item.statementStatus == 'pending'"
						size="small"
						color="error"
						append-icon="mdi-progress-clock"
						text="នៅបញ្ជីកម្ទេច"
					/>
					<v-chip
						v-if="item.statementStatus == 'approved'"
						size="small"
						color="success"
						variant="elevated"
						append-icon="mdi-check-decagram"
						text="ទូទាត់កំទេចរូច"
					/>
				</div>
			</div>
		</template>
		<template #item.jewellerIds="{value}">
			<v-sheet
				rounded
				border="dashed thin"
				min-width="120"
				max-width="300"
				:class="['pa-1']"
			>
				<div
					class="d-flex flex-row align-center "
					v-if="value?.length > 0"
				>
					<template
						v-for="jewelerId in value"
						:key="jewelerId"
					>
						<LogicStaff
							v-if="value.length > 0"
							:id="jewelerId"
							#default="{avatarUrl, fullName}"
						>
							<v-avatar
								class="border"
								v-tooltip="fullName"
								style="margin-right: -10px"
								:image="avatarUrl"
							>
								<UtilImage
									v-if="avatarUrl"
									:src="avatarUrl"
								/>
								<v-icon
									icon="mdi-account"
									v-if="!avatarUrl"
								/>
							</v-avatar>
						</LogicStaff>
					</template>
				</div>
				<div
					v-else
					class="py-2 text-start text-error"
				>
					{{ $t('notSetYet') + $t('jeweler') }}
				</div>
			</v-sheet>
		</template>
		<template #header.createdBy>
			<v-responsive
				width="170"
				class="pa-2 text-caption"
			>
				<EntryUtilDateView v-model:state="dateState"/>
			</v-responsive>
		</template>
		<template #item.createdBy="{item}">
			<UtilUserCreatedByProfile
				:item="dateState != 'created' ? item.updatedByProfile : item[dateState + 'ByProfile']"
				:date="item[dateState + 'At']"
				:show-time-ago="true"
			/>
		</template>
		<template #item.photoUrls="{value}">
			<div class="d-flex justify-center">
				<UtilPhotos
					v-if="value"
					:width="100"
					:src="value"
				/>
				<v-sheet
					v-else
					:width="100"
				/>
			</div>

		</template>
		<template #item.materialCode="{item}">
			<div class="d-flex flex-row justify-center">
				<v-sheet
					border
					rounded
					class="d-flex flex-column overflow-y-auto border-dashed"
					max-width="60"
					height="90"
				>
					<UtilMaterialView
						v-for="mt in item.materials"
						size="small"
						:code="mt.materialCode"
						:level="mt.netLevel"
					/>
				</v-sheet>
			</div>
		</template>
		<template #header.weightInit>
			<div class="d-flex flex-row align-center justify-center ga-1">
				<div class="font-weight-bold text-indigo-accent-4">{{ $t('weight') + $t('entry') }}</div>
				<v-icon
					color="accent"
					icon="$balance"
				/>
			</div>
		</template>
		<template #item.weightInit="{item}">
			<EntryWeight
				:item
			/>
		</template>
		<template #header.debrisPercent="{column}">
			<div class="d-flex flex-row align-center justify-center ga-1 text-error">
				<b>{{ column.title }}</b>
				<v-icon icon="$percent"/>
			</div>
		</template>
		<template #item.debrisPercent="{item}">
			<v-sheet
				v-if="categoryMap[item.categoryId].isAudit && (item.status=== 'closable' || item.status === 'closed')"
				class="d-flex flex-column text-body-2 ga-1"
			>
				<div class="d-flex flex-row justify-space-between">
					<div>{{ $t('loss') }} ៖</div>
					<v-spacer/>
					<v-badge
						color="transparent"
						offset-x="-10"
						:model-value="item.weightLoss < 0"
					>
						<template #default>
							<v-sheet
								min-width="30"
								class="text-end font-weight-bold text-error"
							>{{ formatNum(Math.abs(item.weightLoss), 'standard', 1) }}
							</v-sheet>
						</template>
						<template #badge>
							<span class="text-caption text-warning font-weight-bold">លើស</span>
						</template>

					</v-badge>
				</div>
				<v-divider/>
				<div class="d-flex flex-row justify-space-between">
					<div>{{ $t('debris') }} ៖</div>

					<v-sheet
						min-width="30"
						class="text-end font-weight-bold"
					>{{ formatNumber(item.weightRemainingMaterialAudit, 'standard', 1) }}
					</v-sheet>
				</div>
				<div class="text-right">
					<EntryUtilDebris
						v-if="!([undefined, null].includes(item.lossRemainingAuditPercent))"
						:percent="item.lossRemainingAuditPercent"
					/>
					<v-chip
						size="small"
						color="error"
						variant="flat"
						prepend-icon="mdi-alert-circle"
						class="text-caption"
						text="គ្មានកំទេច"
						v-else
					>

					</v-chip>
				</div>
			</v-sheet>
		</template>
		<template #item.totalProgress="{item}">
			<div class="d-flex flex-row justify-center">
				<v-hover #="{isHovering, props}">
					<v-sheet
						width="120"
						rounded
						:border="!!isHovering"
						v-bind="props"
						class="cursor-pointer py-2"
						@click="routeByEntryId(item.entryNumber)"
					>
						<v-progress-circular
							:rotate="360"
							:size="80"
							:width="isHovering? 12: 9"
							:color="colorPercent(percent(item.totalProgress, item.totalCount))"
							:model-value="percent(item.totalProgress, item.totalCount)"
						>
							<template #default>
								<div class="d-flex flex-column align-center justify-space-between">
									<div>
										<b>{{ item.totalProgress }}</b>/
										<span class="text-primary">{{ item.totalCount }}</span>
									</div>
									<v-spacer/>
									<v-chip
										v-if="percent(item.totalProgress, item.totalCount) < 100"
										size="x-small"
										class="font-weight-bold"
									>{{ formatNum(percent(item.totalProgress, item.totalCount)) }}%
									</v-chip>
								</div>
							</template>
						</v-progress-circular>
					</v-sheet>
				</v-hover>
			</div>
		</template>
		<template #item.status="{value}">
			<EntryUtilEntryStatus
				v-if="value"
				:status="value"
			/>
		</template>
		<template #item.action="{item}">
			<EntryTableAction
				:item="item"
				:actions
			>
			</EntryTableAction>
		</template>

		<template #no-data>
			<UtilEmpty
				:title="$t('noData')"
			/>
		</template>

		<template #bottom>
			<v-divider/>
			<div class="d-flex flex-row pa-1 ">
				<div
					v-if="counted"
					class="d-flex flex-row align-center ga-1"
				>
					<div
						class="border-e"
						v-for="count in counted"
					>
						<LogicEntryCategory
							:id="count.categoryId"
							#="{title}"
						>
							<span>{{ title }}:</span>
							<v-chip
								color="indigo"
								size="small"
								class="font-weight-bold mx-1"
							>
								{{ count.count }}
							</v-chip>

						</LogicEntryCategory>
					</div>
				</div>
				<v-spacer/>
				<UtilTablePagination
					:pagination="serverPagination"
					:loading
					deep
					v-model:items-per-page="itemsPerPage"
					v-model:current-page="currentPage"
					@updated="fetchServerItems"
				/>
			</div>
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
		no-click-animation
		:transition="false"
		v-model:fullscreen="isFullscreen"
		@after-leave="console.log('leave!')"
	>
		<component
			:is="dialogComponent"
			v-bind="dynamicPropsAndEvents.props"
			v-on="dynamicPropsAndEvents.events"
		>
			<template #entry>
				<div
					class="pl-5 text-error"
					v-if="selectedItem"
				>
					<v-icon icon="mdi-timetable"/>
					{{ selectedItem?.entryNumber }}
				</div>
			</template>
		</component>
	</v-dialog>
</template>

<style scoped>

</style>