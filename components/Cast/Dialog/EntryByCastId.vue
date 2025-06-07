<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import percentColor from "~/utils/percent-color";
import {CastActionClose, EntryClearancePreview, PrintEntry} from "#components";

const prop = defineProps<{
	item: any
}>()

const emit = defineEmits<{
	(e: 'close', res?: any): void,
}>();
const {
	data,
	status,
	refresh
} = useLazyAsyncData(`entryBy${prop.item.id}`, async () => await useEntry().listByCastId(prop.item.id));
const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('createdAt'),
		key: 'createdByProfile',
		sortable: false,
		width: 20
	},
	{
		title: $t('entryNumber'),
		key: 'entryNumber',
		sortable: false
	},
	{
		title: $t('status'),
		key: 'status',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('quantity'),
		key: 'progress',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jeweller'),
		key: 'jewellerIds',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('complement'),
		key: 'weightComplement',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('weight') + $t('give'),
		key: 'weight',
		sortable: false,
		align: 'center',
		children: [
			{
				title: $t('init'),
				key: 'weightInit',
				sortable: false
			},
			{
				title: $t('spare'),
				key: 'weightSpare',
				sortable: false
			},
			{
				title: $t('material'),
				key: 'weightAddedMaterial',
				sortable: false,
				align: 'end'
			},
			{
				title: $t('stone'),
				key: 'weightAddedStone',
				sortable: false,
				align: 'end'
			},
		
		
		],
	},
	{
		title: $t('weight') + $t('return'),
		key: 'weightReturn',
		sortable: false,
		align: 'center',
		children: [
			{
				title: $t('update'),
				key: 'weightUpdate',
				sortable: false
			},
			{
				title: $t('stone'),
				key: 'weightRemainingStone',
				sortable: false
			},
			{
				title: $t('material'),
				key: 'weightRemainingMaterial',
				sortable: false,
				align: 'right'
			},
		]
	},
	{
		title: $t('weight') + $t('loss'),
		key: 'loss',
		sortable: false,
		align: 'center',
		children: [
			{
				title: $t('weightLoss'),
				key: 'weightLoss',
				sortable: false,
				align: 'end'
			},
			{
				title: $t('lossRemainingAuditPercent'),
				key: 'lossRemainingAuditPercent',
				sortable: false
			}
		]
	},
	// {
	// 	title: $t('action'),
	// 	key: 'action',
	// 	sortable: false,
	// 	value: (item: any) => item
	// },
];

const dataToRefresh = ref<any>(null)

const statusMap = useState<any>('entryStatusMap', () => {
	return {}
});

const availableCategories = computed<any>(() => {
	let list = data.value
	if (list) {
		return [...new Set(list.map((item: any) => item.categoryId))];
	}
	return []
});
const availableEntryToStatement = computed(() => {
	let list = data.value;
	if (list && list.length > 0) {
		list = list.filter((item: any) => item.status == 'closable' && !item.isStatement);
	}
	return list
})

const viewState = ref<'entry' | 'statement'>('entry');
const closed = ref<boolean>(prop.item.isClosed)
const updateViewState = (event: any) => {
	if (event == 'entry') {
		refresh()
	}
}
const filterByCategory = (id: number) => {
	let list = data.value
	if (list && list.length) {
		list = list.filter((item: any) => item.categoryId == id)
	}
	return list
	
}
const getTotalProgress = (finished: number, total: number) => {
	return (finished / total) * 100;
}

const dialog = ref(false);
const component = shallowRef()
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})
const previewEntryStatement = () => {
	component.value = EntryClearancePreview;
	eventAndProp.value = {
		prop: {
			item: prop.item,
			items: availableEntryToStatement.value
		},
		event: {
			close: (event: any) => {
				if (event) {
					viewState.value = 'statement';
					dataToRefresh.value = event;
				}
				dialog.value = false
			}
		},
	}
	dialog.value = true;
}
const closeCast = () => {
	component.value = CastActionClose;
	eventAndProp.value = {
		prop: {
			item: prop.item
		},
		event: {
			close: (event: any) => {
				if (event) {
					closed.value = true
					dataToRefresh.value = event
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
const detailEntry = (a: any, b: any) => {
	eventAndProp.value = {
		prop: {
			item: b.item,
			hideFooter: true,
			previewState: true
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	component.value = PrintEntry;
	dialog.value = true;
	
}
onMounted(() => {
	useEntry().entryStatuses()
})
</script>

<template>
	<UtilDialogCard
		icon="account-hard-hat-outline"
		:title="$t('entry') + $t('jeweller')"
		class-name="pa-0"
		@close="emit('close', dataToRefresh)"
	>
		<template #header>
			<div class="d-flex flex-row align-center ga-2">
				<v-chip
					variant="flat"
					color="primary"
				>{{ item.remark }}
				</v-chip>
				<v-badge
					:model-value="closed"
					floating
					color="success"
					content="បានទូទាត់"
				><strong>{{ item.entryNumber }}</strong></v-badge>
			</div>
			<v-spacer/>
			<v-btn-toggle
				border
				divided
				mandatory
				v-model="viewState"
				@update:model-value="updateViewState"
			>
				<v-btn
					color="primary"
					value="entry"
				>{{ $t('entry') + $t('jeweller') }}
				</v-btn>
				<v-btn
					value="statement"
				>
					<span>{{ $t('accept') + $t('debris') }}</span>
					<div
						class="text-caption ml-2"
						
						v-if="item.statementApprovedCount || item.statementPendingCount"
					>
						<v-chip
							variant="flat"
							size="small"
							:color="item.statementPendingCount > 0 ?'error': 'success'"
						>{{
								item.statementApprovedCount
							}}
							/{{
								item.statementApprovedCount + item.statementPendingCount
							}}
						</v-chip>
					</div>
				</v-btn>
			</v-btn-toggle>
		</template>
		<v-sheet
			min-height="600"
			min-width="800"
			v-if="status == 'pending'"
		>
			<UtilLoading/>
		</v-sheet>
		<div v-if="status  == 'success'">
			<v-data-table-virtual
				v-if="viewState=='entry'"
				hover
				density="compact"
				fixed-header
				class="text-body-2"
				:headers
				:height="680"
				:items="<any[]>data"
				@click:row="detailEntry"
			>
				<template #no-data>
					<UtilEmpty/>
				</template>
				<template #item.index="{index}">
					<b>{{ index + 1 }}.</b>
				</template>
				<template #item.createdByProfile="{value,item}">
					<UtilUserCreatedByProfile
						size="large"
						:item="value"
						:date="item.createdAt"
						:show-time-ago="true"
					/>
				</template>
				<template #item.entryNumber="{item, value}">
					<div class="py-0  d-flex flex-column">
						<b
							class="text-caption font-weight-bold"
						>{{ value }}</b>
						<LogicEntryCategory
							v-if="item.categoryId"
							:id="item.categoryId"
							#="{title, color}"
						>
							<span :class="`text-${color}`">{{ title }}</span>
						</LogicEntryCategory>
						<div
							v-if="item.isStatement"
							class="py-1"
						>
							<v-chip
								label
								size="small"
								:text="$t('pending')"
								append-icon="mdi-progress-clock"
								v-if="item.statementStatus == 'pending'"
							/>
							<v-chip
								color="success"
								size="small"
								:text="$t('acceptedDebris')"
								append-icon="mdi-check-decagram"
								variant="flat"
								v-if="item.statementStatus == 'approved'"
							/>
						</div>
					</div>
				</template>
				<template #item.status="{value}">
					<div
						class="d-flex flex-column align-center justify-center ga-1 text-caption py-4 px-4"
						:class="`bg-${statusMap[value].color}`"
					>
						<span>{{ statusMap[value].title }}</span>
						<v-icon :icon="statusMap[value].icon"/>
					</div>
				</template>
				<template #item.progress="{item}">
					<LogicProgressColor
						v-slot="{color}"
						:percent="getTotalProgress(item.totalProgress, item.totalCount)"
					>
						<v-progress-circular
							:model-value="getTotalProgress(item.totalProgress, item.totalCount)"
							:rotate="360"
							:size="55"
							:width="8"
							:color="color"
						>
							<template v-slot:default>
							<span class="text-caption">
								<b>{{ item.totalProgress }}</b><span>/{{ item.totalCount }}</span>
							</span>
							</template>
						</v-progress-circular>
					</LogicProgressColor>
				</template>
				
				<template #header.jewellerIds="{column}">
					<v-icon icon="mdi-account-multiple-outline"/>
					<strong>{{ column.title }}</strong>
				</template>
				<template #item.jewellerIds="{value}">
					<UtilTableElementStaff
						v-if="value"
						:min-width="100"
						:ids="value"
					/>
				</template>
				<template #header.weightComplement="{column}">
					<div class="text-indigo">
						<v-icon icon="mdi-layers-plus"/>
						<strong>{{ column.title }}</strong></div>
				</template>
				<template #item.weightComplement="{value}">
					<span
						v-if="value"
						class="text-indigo font-weight-bold"
					>+ {{ formatNum(value) }}</span>
				</template>
				<!--<editor-fold desc="WeightReturn">-->
				<template #header.weight="{column}">
					<div class="text-caption bg-indigo pa-2 font-weight-bold ma-0 pa-0 border-s">{{ column.title }}
						<v-icon icon="mdi-arrow-top-right-bold-box"></v-icon>
					</div>
				
				</template>
				<template #header.weightInit="{column}">
					<div class="text-indigo d-flex flex-row align-center ma-0 pa-0 border-s fill-height pl-2">
						<v-icon
							size="20"
							icon="mdi-archive-star-outline"
						></v-icon>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightInit="{value, item}">
					<div class="d-flex flex-column justify-center ma-0 pa-0 border-s fill-height pl-2">
						<span class="text-body-1">{{ formatNum(value) }}</span>
						<div class="d-flex flex-row ga-1 text-caption">
							<span>{{ $t('jeweller') }}:</span><strong class="text-indigo">{{
								formatNum(item.weightJeweller)
							}}</strong></div>
					</div>
				</template>
				<template #header.weightSpare="{column}">
					<div class="text-error d-flex flex-row align-center text-caption">
						
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightSpare="{value}">
					<div
						class="d-flex flex-column align-center text-caption"
						v-if="value"
					>
						<span class="text-body-2 text-error">{{ formatNum(value) }}</span>
					
					</div>
				</template>
				<template #header.weightAddedMaterial="{column}">
					<div
						class="text-indigo d-flex flex-row align-center text-caption"
						v-tooltip="'លស់ឫគ្រឿងបន្ថែម'"
					>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightAddedMaterial="{value}">
					<div
						class="d-flex flex-column align-center text-caption"
						v-if="value"
					>
						<span class="text-body-2 text-indigo">{{ formatNum(value) }}</span>
					
					</div>
				</template>
				<template #header.weightAddedStone="{column}">
					<div
						class="text-indigo d-flex flex-row align-center justify-center text-caption border-e fill-height pr-2"
						v-tooltip="'លស់ឫគ្រឿងបន្ថែម'"
					>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightAddedStone="{value}">
					<div
						class="d-flex flex-column align-center text-caption border-e fill-height pr-2 justify-center"
					>
						<span
							v-if="value"
							class="text-body-2 text-indigo"
						>{{ formatNum(value) }}</span>
					
					</div>
				</template>
				<!--</editor-fold>-->
				<!--<editor-fold desc="WeightGive">-->
				<template #header.weightReturn="{column}">
					<div class="text-caption  pa-2 font-weight-bold ma-0 pa-0">{{ column.title }}
						<v-icon icon="mdi-arrow-bottom-left-bold-box"></v-icon>
					</div>
				</template>
				<template #header.weightUpdate="{column}">
					<div class="text-indigo d-flex flex-row align-center ma-0 pa-0  fill-height">
						<v-icon
							size="20"
							icon="mdi-update"
						></v-icon>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightUpdate="{value}">
					<div class="d-flex flex-column justify-center ma-0 pa-0  fill-height">
						<span
							class="text-body-1 font-weight-bold"
						>{{ formatNum(value) }}</span>
					
					</div>
				</template>
				<template #header.weightRemainingMaterial="{column}">
					<div
						class="text-indigo d-flex flex-row justify-end text-caption text-end"
						v-tooltip="'លស់ឫគ្រឿងបន្ថែម'"
					>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightRemainingMaterial="{value, item}">
					<div
						class="d-flex flex-column align-end ga-1 text-caption"
						v-if="value"
					>
						<span class="text-body-2 text-error font-weight-bold">{{ formatNum(value) }}</span>
						<div
							v-if="item.weightRemainingMaterialAudit"
							class="d-flex flex-row ga-1 align-center"
						>
							<span>{{ $t('debris') }}</span>
							<v-icon
								size="15"
								icon="mdi-recycle-variant"
							/>
							:
							<v-chip
								size="x-small"
								class="font-weight-bold"
							>{{ formatNum(item.weightRemainingMaterialAudit) }}
							</v-chip>
						</div>
						<span :class="`text-${percentColor(item.remainingAuditPercent)}`">{{
								formatNum(item.remainingAuditPercent, 'standard', 2)
							}}%</span>
					</div>
				</template>
				<template #header.weightRemainingStone="{column}">
					<div
						class="text-indigo d-flex flex-row align-center text-caption"
						v-tooltip="'លស់ឫគ្រឿងបន្ថែម'"
					>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightRemainingStone="{value}">
					<div
						class="d-flex flex-column align-center text-caption"
						v-if="value"
					>
						<span class="text-body-2 text-indigo">{{ formatNum(value) }}</span>
					
					</div>
				</template>
				<!--</editor-fold>-->
				<!--<editor-fold desc="WeightLoss">-->
				<template #header.loss="{column}">
					<div class="text-caption bg-error pa-2 font-weight-bold ma-0 pa-0 border-s">{{ column.title }}
						<v-icon icon="mdi-alert-octagram-outline"></v-icon>
					</div>
				
				</template>
				<template #header.weightLoss="{column}">
					<div class="text-error d-flex flex-row align-center ma-0 pa-0 border-s fill-height pl-2">
						<v-icon
							size="20"
							icon="mdi-alert-octagon-outline"
						></v-icon>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightLoss="{value, item}">
					<div class="d-flex flex-column align-end justify-center ma-0 pa-0 border-s fill-height pl-2">
						<span class="text-body-2 text-error font-weight-bold">
							<span
								class="text-caption mr-2 text-grey"
								v-if="value < 0"
							>លើស</span>{{
								formatNum(Math.abs(value))
							}}</span>
						<v-chip
							size="x-small"
							variant="flat"
							:color="percentColor(item.lossPercent)"
						>{{ formatNum(item.lossPercent, 'standard', 2) }}%
						</v-chip>
					</div>
				</template>
				<template #header.lossRemainingAuditPercent="{column}">
					<div
						class="text-indigo d-flex flex-row justify-end text-caption text-end"
						v-tooltip="'លស់ឫគ្រឿងបន្ថែម'"
					>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.lossRemainingAuditPercent="{value, item}">
					<div
						class="d-flex flex-column align-end ga-1 text-caption"
						v-if="value"
					>
						<span class="text-body-2 ">{{ item.weightLoss }} / {{
								item.weightRemainingMaterialAudit
							}}</span>
						<div
							class="d-flex flex-row ga-1 align-center"
						>
							<span :class="`text-${percentColor(item.remainingAuditPercent)}`">{{
									formatNum(value, 'standard', 2)
								}}%</span>
						</div>
					</div>
				</template>
				<!--</editor-fold>-->
				
				<template #bottom>
					<v-divider/>
					<!--<editor-fold desc="Summary">-->
					<div class="pa-2 ga-2 d-flex flex-row align-center justify-end">
						<v-sheet
							border
							class="d-flex flex-row align-center pa-2 rounded"
						>
							<div class="d-flex flex-row align-center">
								<v-icon
									icon="mdi-arrow-left-bottom"
									size="small"
								/>
								<pre>{{ $t('jw') + $t('return') + $t('total') }}:</pre>
								<v-chip
									color="purple"
									class="font-weight-bold"
								>{{ formatNum(sumArray(data, 'weightRemainingMaterial')) }}
								</v-chip>
							</div>
							<div
								class="d-flex flex-row align-center text-caption"
								v-if="sumArray(data, 'weightRemainingMaterialAudit') > 0"
							>,
								<pre>{{ $t('debris') + $t('total') }}:</pre>
								<v-chip
									size="small"
									class="font-weight-bold"
									prepend-icon="mdi-recycle-variant"
								>: {{ formatNum(sumArray(data, 'weightRemainingMaterialAudit')) }}
								</v-chip>
							</div>
							<div
								class="d-flex flex-row align-center text-caption"
								v-if="sumArray(data, 'weightSpare') > 0"
							>,
								<pre>{{ $t('spare') + $t('total') }}:</pre>
								<v-chip
									size="small"
									class="font-weight-bold"
									prepend-icon="mdi-alert-octagram-outline"
								>: {{ formatNum(sumArray(data, 'weightSpare')) }}
								</v-chip>
							</div>
						</v-sheet>
						<v-btn
							v-if="availableEntryToStatement.length > 0"
							:text="`ទូទាត់បញ្ជីx${availableEntryToStatement.length}`"
							@click="previewEntryStatement"
						/>
						<v-spacer></v-spacer>
						<template v-for="categoryId in availableCategories">
							<LogicEntryCategory
								:id="categoryId"
								#="{title}"
							>
								<div class="d-flex flex-row align-center">
									<pre>{{ title }}:</pre>
									<div
										class="font-weight-bold px-2"
									>
										<span
											class="text-caption mr-1 text-grey"
											v-if="sumArray(filterByCategory(categoryId), 'weightLoss') < 0"
										>លើស⚠</span>
										
										<div>{{
												formatNum(Math.abs(sumArray(filterByCategory(categoryId), 'weightLoss')), 'standard', 1)
											}}
										</div>
									</div>
									<v-chip
										size="small"
										class="font-weight-bold"
										:color="percentColor(percent(sumArray(filterByCategory(categoryId), 'weightLoss'), sumArray(data, 'weightLoss')))"
									>{{
											formatNum(percent(sumArray(filterByCategory(categoryId), 'weightLoss'), sumArray(data, 'weightLoss')), 'standard', 2)
										}}%
									</v-chip>
								</div>
							</LogicEntryCategory>
						</template>
						<div class="d-flex flex-row ga-1 align-center">
							<pre>{{ $t('total') + $t('loss') }}:</pre>
							<v-chip
								class="font-weight-bold"
								color="error"
								variant="flat"
							>{{ formatNum(Math.abs(sumArray(data, 'weightLoss')), 'standard', 1) }}
							</v-chip>
						</div>
					</div>
					<!--</editor-fold>-->
				</template>
			</v-data-table-virtual>
			<div v-if="viewState== 'statement'">
				<StatementByCastId
					@refresh="refresh"
					v-model:refresh-data="dataToRefresh"
					:item
				/>
			</div>
		</div>
		<template #submit>
			<v-btn
				v-if="!closed"
				:disabled="!useMenu().checkKey('cast:close')"
				variant="flat"
				color="success"
				text="បិទពុម្ភ"
				append-icon="mdi-check-decagram-outline"
				@click="closeCast"
			/>
		</template>
	</UtilDialogCard>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<component
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>

</template>

<style scoped>

</style>