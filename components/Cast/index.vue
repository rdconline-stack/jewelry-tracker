<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import type {ListCast} from "~/types/cast";
import type {GroupAction} from "~/types/action";
import type {Pagination} from "~/types/pagination";
import {statuesWax} from "~/types/utilities-filter";
import {
	CastActionCancelClose,
	CastActionClose,
	CastActionPrint,
	CastActionRemnant,
	CastDialogAssignHandlerToCast,
	CastFormAccept,
	CastFormDebris,
	UtilAskToDelete,
	UtilTransactionNote
} from "#components";
import {calculateDuration} from "../../types/util";

const filterState = useState<any>('filterCasting');
const loading = defineModel<boolean>();
const dialog = ref(false);
const componentType = shallowRef();
const propAndEvent = shallowRef({
	prop: {},
	event: {}
});
const selectedItem = ref<ListCast | null>()
const userState = ref<'created' | 'updated' | 'castDate'>('updated')
let headers: Header[] = [
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('castNumber') + '/' + $t('entryNumber'),
		key: 'entry',
		sortable: false,
		
	},
	{
		title: $t('material'),
		key: 'material',
		sortable: false,
		align: 'center',
		width: 150
	},
	{
		title: $t('updateDate'),
		key: 'updatedAt',
		sortable: false,
		maxWidth: '260'
	},
	{
		title: $t('photo') + '📷',
		key: 'photoUrls',
		sortable: false,
		fixed: true,
		maxWidth: '100',
		align: 'center'
	},
	{
		title: $t('wax'),
		key: 'weightWax',
		sortable: false,
		align: 'start'
	},
	{
		title: $t('estimate') + '🎛️',
		key: 'weightEstimate',
		sortable: false,
		align: 'start'
	},
	{
		title: $t('actual') + '➡️',
		key: 'weightActual',
		sortable: false,
		align: 'end',
		value: (item: any) => formatNum(item.weightActual)
	},
	{
		title: $t('result') + '⬅️',
		key: 'weightResult',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('clean') + '✨',
		key: 'weightClean',
		sortable: false,
		align: 'end'
	},
	// {
	// 	title: $t('debris') + '♻️',
	// 	key: 'weightDebris',
	// 	sortable: false,
	// 	align: 'end'
	// },
	{
		title: $t('shake') + '🌀',
		key: 'weightShake',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('root') + '🪸',
		key: 'weightRoot',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('jewelry') + '💍',
		key: 'weightJewelry',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('balance'),
		key: 'weightBalance',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jewelryInfo'),
		key: 'detail',
		align: 'center',
		sortable: false,
		width: 120
	},
	
	{
		title: $t('status'),
		key: 'status',
		align: 'center',
		sortable: false,
	},
	// {
	// 	title: $t('deadline'),
	// 	key: 'deadline',
	// 	align: 'end',
	// 	sortable: true,
	// 	width: 80,
	// },
	
	{
		title: $t('action'),
		key: 'action',
		align: 'end',
		sortable: false,
		width: 40
	}
];

const headerComputed = computed(() => {
	const features = useMenu().features;
	const showFinish = features.value.find((item: any) => (item.viewAuthKey == 'cast:jewelry-progress'))
	return showFinish ? headers.concat(
		// {
		// 	title: $t('finished'),
		// 	key: 'finished',
		// 	align: 'end',
		// 	sortable: false,
		// 	width: 120
		// }
	) : headers
})

const actions: GroupAction<ListCast>[] = [
	{
		devOnly: false,
		title: $t('transaction'),
		icon: 'mdi-transit-connection',
		onChange(item: ListCast) {
			selectedItem.value = item;
			componentType.value = UtilTransactionNote;
			propAndEvent.value = {
				prop: {
					serviceType: 'cast',
					serviceId: item.id,
					minusHeight: 350
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		devOnly: false,
		title: $t('print'),
		icon: 'mdi-printer',
		cover(item: ListCast): boolean | undefined {
			return (item.status === 'deleted')
		},
		onChange(item: ListCast) {
			componentType.value = CastActionPrint;
			propAndEvent.value = {
				prop: {
					item: item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		devOnly: false,
		title: $t('delete'),
		icon: 'mdi-delete-clock',
		cover(item: ListCast) {
			return (item.status === 'cast' || item.status === 'cut' || item.status === 'deleted' || item.isClosed === true)
		},
		onChange(item: ListCast) {
			componentType.value = UtilAskToDelete;
			selectedItem.value = item;
			propAndEvent.value = {
				prop: {
					type: 'error',
					text: $t('areYouSure') + $t('delete') + '?' + ' ' + item.entryNumber
				},
				event: {
					confirm: onCancel,
					disprove: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		devOnly: false,
		title: $t('return') + $t('toWax'),
		icon: 'mdi-fire-alert',
		cover(item: ListCast) {
			return (item.status === 'wax' || item.status === 'deleted' || item.isClosed === true)
		},
		disable(item: ListCast) {
			return (item.status === 'cut' || item.totalCut > 0 || item.totalBroken > 0)
		},
		onChange(item: ListCast) {
			selectedItem.value = item
			componentType.value = UtilAskToDelete;
			propAndEvent.value = {
				prop: {
					type: 'error',
					text: $t('areYouSure') + $t('delete') + '?' + ' ' + item.entryNumber
				},
				event: {
					confirm: backward,
					disprove: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		devOnly: false,
		title: $t('remnantFromCut'),
		icon: 'mdi-tray-arrow-down',
		color: 'primary',
		cover(item: ListCast) {
			return (item.status === 'wax' || item.status === 'deleted' || item.status === 'broken' || item.isClosed === true)
		},
		onChange(item: ListCast) {
			componentType.value = CastActionRemnant;
			propAndEvent.value = {
				prop: {
					item: item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true;
		}
	},
	{
		color: 'warning',
		devOnly: false,
		icon: 'mdi-arrow-left-thin-circle-outline',
		title: $t('edit') + $t('weight'),
		onChange(item: ListCast) {
			componentType.value = CastFormDebris;
			propAndEvent.value = {
				prop: {
					icon: 'mdi-arrow-left-thin-circle-outline',
					title: $t('returnDebris'),
					item: item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		},
		cover(item: ListCast) {
			return !!(item.status === 'wax' || item.status === 'deleted' || item.isClosed)
		},
	},
	{
		devOnly: false,
		title: $t('acceptCast'),
		icon: 'mdi-arrow-down-circle',
		cover(item: ListCast) {
			return (item.status === 'cast' || item.status === 'cut' || item.status === 'deleted' || item.status === 'broken')
		},
		onChange(item: ListCast) {
			componentType.value = CastFormAccept;
			propAndEvent.value = {
				prop: {
					item: item,
					icon: 'mdi-arrow-down-circle'
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		devOnly: false,
		color: 'warning',
		icon: '$edit',
		title: $t('edit') + $t('entry'),
		cover(item: ListCast) {
			return !!(item.status !== 'wax')
		},
		onChange(item: ListCast) {
			navigateTo({
				name: 'cast-create',
				query: {
					id: item.id
				}
			})
		}
	},
	{
		devOnly: false,
		icon: 'mdi-check-decagram',
		title: $t('closeCast'),
		cover(item: ListCast) {
			return (item.isClosable === false || !useMenu().checkKey('cast:close'))
		},
		color: 'success',
		onChange(item: ListCast) {
			componentType.value = CastActionClose;
			propAndEvent.value = {
				prop: {
					item: item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		devOnly: false,
		icon: 'mdi-reload-alert',
		title: $t('cancelCloseCast'),
		cover(item: ListCast) {
			return (item.isClosed === false) || !useMenu().checkKey('cast:close')
		},
		color: 'error',
		onChange(item: ListCast) {
			componentType.value = CastActionCancelClose;
			propAndEvent.value = {
				prop: {
					item: item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	}
];

const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
})
const serverItems = ref<ListCast[]>([]);
const paginationData = ref<Pagination>();
const summaryData = ref<any>();
const serverLimit = ref<number>(15);
const fetchItem = async () => {
	loading.value = true;
	filterState.value = {...filterState.value, limit: serverLimit.value}
	const {records, pagination, summary} = await useCast().listCast({
		...filterState.value,
		orderBy: 'updated_at',
		orderDir: 'desc',
	});
	if (records) {
		serverItems.value = records
	}
	if (pagination) {
		paginationData.value = pagination;
	}
	if (summary) {
		summaryData.value = summary;
	}
	loading.value = false;
}
const paginationHandler = (event: any) => {
	const pageFilter = useUtil().handlePageChange(event, filterState.value);
	filterState.value = {...filterState.value, ...pageFilter}
	fetchItem();
}
const detail = (item: ListCast) => {
	navigateTo({
		name: `cast-detail-id`,
		params: {
			id: item.id,
		}
	})
}
const onCancel = async () => {
	if (selectedItem.value) {
		const res = await useCast().deleteCast(selectedItem.value.id);
		if (res) {
			fetchItem();
		}
	}
	dialog.value = false
}
const backward = async () => {
	if (selectedItem.value) {
		const res = await useCast().backward(selectedItem.value.id)
		if (res) {
			fetchItem();
		}
	}
	dialog.value = false
}
const closeDialog = (event: any) => {
	if (event) {
		fetchItem();
	}
	dialog.value = false;
}
const warnDeadlineColor = (count: number) => {
	if (count < 0) {
		return 'text-red-darken-4'
	} else if (count < 2) {
		return 'text-warning'
	} else if (count < 3) {
		return 'text-amber-darken-3'
	} else if (count < 5) {
		return 'text-amber-darken-1'
	}
	return 'text-indigo'
}

const progressFinished = (finished: number, total: number) => {
	return (finished / total) * 100;
}

const detailById = (id: number) => {
	navigateTo({
		name: 'cast-detail-info-id',
		params: {
			id: id
		}
	})
}
const assignHandler = (item: any) => {
	componentType.value = CastDialogAssignHandlerToCast;
	propAndEvent.value = {
		event: {
			close: (event: any) => {
				if (event) {
					fetchItem();
				}
				dialog.value = false
			}
		},
		prop: {
			item
		}
	}
	dialog.value = true;
}
defineExpose({
	fetchItem
});
onMounted(() => {
	fetchItem()
})
</script>

<template>
	<v-data-table-server
		v-model:items-per-page="serverLimit"
		:headers="headerComputed"
		:height="$vuetify.display.height - 185"
		:items-per-page-text="$t('itemsPerPageText')"
		:items="serverItems"
		:loading="loading"
		:items-length="paginationData?.totalRecord || 0"
		:page="paginationData?.page || 1"
		class="font-weight-bold"
		fixed-footer
		fixed-header
		hover
		@update:page="paginationHandler({page: $event})"
		@update:itemsPerPage="paginationHandler({limit: $event})"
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
			<div
				v-if="summaryData"
				class="d-flex flex-row ga-2 align-center"
			>
				{{ $t('quantity') + $t('jw') }}:
				<v-chip
					variant="text"
					class="font-weight-bold text-indigo"
				>{{ summaryData.totalCount }}
				</v-chip>
				{{ $t('complementCount') }}:
				<v-chip
					variant="flat"
					color="deep-orange-accent-4"
					size="small"
				>
					<v-icon
						icon="mdi-alert-rhombus"
						start
					></v-icon>
					{{ summaryData.totalComplementCount }}
				</v-chip>
				{{ $t('weightWax') }}:
				<v-chip
					class="font-weight-bold"
					color="orange"
				>{{ useUtil().numberFormat(summaryData.totalWeightWax) }}
				</v-chip>
				{{ $t('weightEstimate') }}:
				<v-chip
					color="purple"
					class="font-weight-bold"
				>{{ useUtil().numberFormat(summaryData.totalWeightEstimate) }}
				</v-chip>
			</div>
			<v-spacer/>
		</template>
		<template #item.entry="{item}">
			<div class="d-flex flex-column align-start my-1 ">
				<v-badge
					v-model="item.isClosed"
					inline
					color="success"
				>
					<template #badge>
						<div class="text-caption">
							{{ $t('closed') }}
							<v-icon icon="mdi-check-decagram"/>
						</div>
					</template>
					<v-chip
						size="small"
						border
						rounded
						class="font-weight-bold"
						:class="item.status=== 'deleted'? 'text-error': ''"
						variant="tonal"
						color="indigo"
					>
						{{ item.remark }}
					</v-chip>
				</v-badge>
				<div
					class="text-caption font-weight-bold"
					:class="item.status=== 'deleted'? 'text-decoration-line-through text-error': ''"
				>{{ item.entryNumber }}
				</div>
				<v-chip
					rounded
					v-if="item.status == 'cut' || item.status== 'cast'"
					:variant="item.handleBy ? 'tonal' : 'flat'"
					:color="item.handleBy ? 'success' : 'error'"
					@click="assignHandler(item)"
				>
					<template v-if="item.handleBy">
						<v-avatar size="30">
							<UtilImage
								:width="30"
								:height="30"
								:src="item.handleByProfile.avatarUrl"
							/>
						</v-avatar>
						<b class="pl-1">{{ item.handleByProfile.fullName }}</b>
					</template>
					<template v-else>
						<span class="text-caption">{{ $t('assignHandler') }}</span>
					</template>
				</v-chip>
			</div>
		</template>
		<template #item.material="{item}">
			<div class="d-flex flex-column align-start">
				
				<UtilMaterialView
					v-if="item.materialCode"
					:code="item.materialCode"
					:level="<number>item.netLevel"
					:actualLevel="<number>item.actualNetLevel"
				/>
				<div
					class="text-caption pl-3 font-weight-bold"
					:class="item.completedAt ?  'text-success': 'text-indigo'"
				>
					<v-icon
						:icon="item.completedAt ? 'mdi-clock-check-outline': 'mdi-update'"
					/>
					:
					<span v-if="item.completedAt">{{
							calculateDuration(new Date(item.createdAt), new Date(item.completedAt)).displayDate.value
						}}</span>
					<span v-if="!item.completedAt">{{
							calculateDuration(new Date(item.createdAt), new Date()).displayDate.value
						}} </span>
				</div>
				<div
					v-if="item.complementCount"
					class="text-caption pl-3 d-flex align-center ga-1"
				>
					<span>{{ $t('complement') }}:</span>
					
					<v-chip
						variant="flat"
						color="deep-orange-accent-4"
						size="small"
					>
						<v-icon
							icon="mdi-alert-rhombus"
							start
						></v-icon>
						{{ item.complementCount }}
					</v-chip>
				</div>
			</div>
		</template>
		<template #item.photoUrls="{value}">
			<UtilPhotos
				:src="value"
				:dialog="true"
				:height="70"
				:width="70"
				:is-up-to-date="true"
			/>
		</template>
		<template #header.updatedAt>
			<div>
				<v-btn-toggle
					density="compact"
					border
					mandatory
					divided
					v-model="userState"
				>
					<v-btn
						size="small"
						value="created"
						:text="$t('create')"
					/>
					<v-btn
						size="small"
						value="updated"
						:text="$t('edit')"
					/>
					<v-btn
						color="success "
						size="small"
						:text="$t('cast')"
						value="castDate"
					></v-btn>
				</v-btn-toggle>
			</div>
		</template>
		<template #item.updatedAt="{item}">
			<UtilUserCreatedByProfile
				v-if="item[userState+'ByProfile']"
				:item="item[userState+'ByProfile']"
				:date="item[userState+'At']"
			/>
			<UtilUserCreatedByProfile
				v-if="userState == 'castDate' && item.castByProfile"
				:item="item.castByProfile"
				:date="item.castDate"
				format="DD/MM/YYYY"
			/>
		</template>
		<template #item.weightWax="{value,item}">
			<span
				class="text-orange-darken-3"
				v-if="item.status !== 'deleted'"
			>{{ formatNum(value) }}</span>
		</template>
		<template #item.weightEstimate="{value,item}">
			<span
				class="text-purple-darken-3"
				v-if="item.status !== 'deleted'"
			>{{ formatNum(value) }}</span>
		</template>
		<template #item.weightResult="{item}">
			<div class="d-flex flex-column align-end">
				<div>{{ formatNum(item.weightResult) }}</div>
				<div
					v-if="item.weightActual && item.weightResult"
				>
					<CastUtilCheckBalance
						class="text-caption"
						:value-a="item.weightActual"
						:value-b="item.weightResult"
					/>
				</div>
			</div>
		</template>
		<template #item.weightClean="{item}">
			<div class="d-flex flex-column align-end">
				<div>{{ formatNum(item.weightClean) }}</div>
				<div
					v-if="item.weightResult && item.weightClean"
				>
					<CastUtilCheckBalance
						class="text-caption"
						:value-a="item.weightResult"
						:value-b="item.weightClean"
					/>
				</div>
			</div>
		</template>
		<template #item.weightShake="{item}">
			<div class="d-flex flex-column align-end">
				<div>{{ formatNum(item.weightShake) }}</div>
				<div
					v-if="item.weightClean && item.weightShake"
				>
					<CastUtilCheckBalance
						class="text-caption"
						:value-a="item.weightClean"
						:value-b="item.weightShake"
					/>
				</div>
			</div>
		</template>
		<template #item.weightRoot="{item}">
			<div class="d-flex flex-column align-end">
				<div>{{ formatNum(item.weightRoot) }}</div>
				<div
					v-if="item.weightShake && item.weightRoot && item.weightJewelry"
				>
					<CastUtilCheckBalance
						class="text-caption"
						:value-a="item.weightShake"
						:value-b="item.weightRoot + item.weightJewelry"
					/>
				</div>
			</div>
		</template>
		<template #item.weightJewelry="{item}">
			<div class="d-flex flex-column align-end">
				<v-chip
					class="text-indigo-darken-3 font-weight-bold mb-1"
					v-if="item.weightJewelry"
				>{{ formatNum(item.weightJewelry) }}
				</v-chip>
				<CastUtilCheckBalance
					class="text-caption"
					v-if="item.weightJewelry && item.weightJewelryCut"
					:value-a="item.weightJewelry"
					:value-b="item.weightJewelryCut"
				/>
			</div>
		</template>
		<template #item.weightBalance="{item}">
			<div
				class="d-flex flex-column ga-1 font-weight-bold"
				v-if="item.weightActual"
			>
				<div class="d-flex justify-space-between border-b">
					<span>♻️</span>
					<v-chip
						density="compact"
						variant="text"
						color="primary"
						v-if="item.weightDebris"
					>{{ formatNum(item.weightDebris) }}
					</v-chip>
				</div>
				<div class="d-flex justify-space-between border-b">
					<span>✂️</span>
					<v-chip
						variant="text"
						density="compact"
						color="indigo"
						v-if="item.weightCutBalance"
					>{{ formatNum(item.weightCutBalance) }}
					</v-chip>
				</div>
				<div class="d-flex justify-space-between">
					<span>❌</span>
					<v-chip
						variant="text"
						density="compact"
						color="red"
						v-if="item.weightResultLoss || item.weightShakeLoss"
					>{{ formatNum(item.weightResultLoss + item.weightShakeLoss) }}
					</v-chip>
				</div>
			</div>
		</template>
		<template #item.status="{value, item}">
			<CastUtilStatus
				v-if="value"
				:value
			/>
			<div
				v-if="item.status === 'wax'"
				:class="[
					'font-weight-regular pr-0 text-caption d-flex flex-row justify-center',
					 warnDeadlineColor(calculateDuration(new Date(), new Date(value)).days)
				]"
			>
				<div>{{ calculateDuration(new Date(), new Date(item.deadline)).days > 0 ? 'សល់' : 'ហួស' }}:</div>
				
				<div
				>
					<b>{{ Math.abs(calculateDuration(new Date(), new Date(item.deadline)).days) }}</b> {{ $t('day') }}
				</div>
			</div>
		</template>
		<template #item.detail="{item}">
			<v-btn
				:disabled="item.status === 'broken'"
				variant="tonal"
				rounded
				append-icon="mdi-playlist-star"
				:text="$t('detail')"
				@click="detail(item)"
			></v-btn>
			<v-sheet class="text-caption pt-1 d-flex flex-row align-center ga-1">
				<LogicProgressCast
					:broken="item.totalBroken"
					:cut="item.totalCut"
					:total="item.totalCount"
				/>
				<div>(<b class="text-error">{{
						item.totalBroken
					}}</b>/<b class="text-success">{{ item.totalCut }}</b>/{{
						item.totalCount
					}})
				</div>
			</v-sheet>
		</template>
		
		<!--		<template #header.finished="{column}">-->
		<!--			<div class="font-weight-bold text-success">-->
		<!--				<v-icon icon="$success"/>-->
		<!--				<strong>{{ column.title }}</strong>-->
		<!--			</div>-->
		<!--		</template>-->
		<!--		<template #item.finished="{item}">-->
		<!--			<LogicProgressColor-->
		<!--				v-slot="{color}"-->
		<!--				:percent="progressFinished(item.totalFinished, item.totalCount)"-->
		<!--			>-->
		<!--				<v-hover #default="{props, isHovering}">-->
		<!--					<v-progress-circular-->
		<!--						v-if="item.status === 'cut'"-->
		<!--						@click="detailById(item.id)"-->
		<!--						v-bind="props"-->
		<!--						class="cursor-pointer"-->
		<!--						:rotate="360"-->
		<!--						:size="70"-->
		<!--						:width="8"-->
		<!--						:color="color"-->
		<!--						:model-value="progressFinished(item.totalFinished, item.totalCount)"-->
		<!--					>-->
		<!--						<template #default>-->
		<!--							<div :class="{'text-decoration-underline' : isHovering}">-->
		<!--								<span-->
		<!--									class="font-weight-light"-->
		<!--								>-->
		<!--									{{ item.totalFinished }}-->
		<!--								</span>-->
		<!--								<span class="text-indigo-darken-1"> / {{-->
		<!--										item.totalCount-->
		<!--									}}-->
		<!--								</span>-->
		<!--							</div>-->
		<!--						</template>-->
		<!--					</v-progress-circular>-->
		<!--				</v-hover>-->
		<!--			</LogicProgressColor>-->
		<!--		</template>-->
		<!--		-->
		<template #item.action="{item}">
			<UtilGroupAction
				:item="item"
				:lists="actions"
			/>
		</template>
	</v-data-table-server>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="propAndEvent.prop"
			v-on="propAndEvent.event"
		>
			<template #cast>
				<div
					v-if="selectedItem"
					class="pl-3 d-flex ga-2 flex-row align-center"
				>
					{{ $t('castNumber') }}:
					<v-chip
						color="indigo"
						class="font-weight-bold"
					>{{ selectedItem.remark }}
					</v-chip>
					<b>{{ selectedItem.entryNumber }}</b>
				</div>
			</template>
		</component>
	</v-dialog>
</template>

<style scoped>

</style>
