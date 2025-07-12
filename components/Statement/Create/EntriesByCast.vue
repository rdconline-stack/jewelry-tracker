<script
	setup
	lang="ts"
>

import {PrintEntry} from "#components";

const prop = defineProps<{
	cast: any;
	jewelries: any[]
}>()
const emit = defineEmits<{
	(e: 'close'): void,
	(e: 'selected', arrayEntries: any[]): void
}>();

const entryCategoryMap = useState<any>('entryCategoryMap');
const statusMap = useState<any>('entryStatusMap', () => {
	return {}
});

const {
	data,
	status,
	refresh
} = useLazyAsyncData(`entryBy${prop.cast.id}`, async () => await useEntry().listByCastId(prop.cast.id));


const step = ref<string>('jewelry');
const steps = ref([
	{
		title: 'គ្រឿងក្នុងពុម្ភ',
		icon: 'mdi-ring',
		value: 'jewelry'
	},
	{
		title: 'ការងារជាង',
		icon: 'mdi-tools',
		value: 'entry'
	}
])
const items = computed<any[]>(() => {
	let fetchItems: any[] = [];
	let arrayItems: any[] = [];
	if (status.value == 'success') {
		fetchItems = data.value
	}
	if (fetchItems && fetchItems.length > 0) {
		fetchItems.forEach((item: any) => {
			arrayItems.push({
				...item,
				isRecyclable: entryCategoryMap.value[item.categoryId].isRecyclable,
			});
		})
	}
	return arrayItems;
});

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 15,
	},
	{
		title: $t('createdAt'),
		key: 'createdByProfile',
		sortable: false,
		width: 200
	},
	{
		title: $t('entryNumber'),
		key: 'entryNumber',
		sortable: false
	}, {
		title: $t('status'),
		key: 'status',
		align: 'center',
		sortable: false,
		minWidth: '145'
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
				align: 'end',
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
				title: $t('loss'),
				key: 'weightLoss',
				sortable: false,
				align: 'end'
			},
			{
				title: '%' + $t('debris'),
				key: 'lossRemainingAuditPercent',
				sortable: false
			}
		]
	},
];

const dialog = ref(false);
const component = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
});

const availableEntryToCreateStatement = computed(() => {
	let arraysFilter: any[] = []
	if (items.value && items.value.length > 0) {
		arraysFilter = items.value.filter((item: any) => item.status == 'closable' && !item.isStatement && item.isRecyclable);
	}
	return arraysFilter;
})

const statementState = computed(() => {
	if (prop.cast.totalFinished == prop.cast.totalCount) {
		if (prop.cast.statementApprovedCount || prop.cast.statementPendingCount) {
			return 'check'
		}
		return 'available'
	}
	return false
})
const totalLoss = computed(() => {
	const categoryIds = [...new Set(items.value.map(item => item.categoryId))]
	let arrayLoss: any[] = []
	categoryIds.forEach(id => {
		arrayLoss.push({
			title: entryCategoryMap.value[id]?.title,
			value: sumArray(items.value.filter(item => item.categoryId == id), 'weightLoss'),
			color: percentColorWarn(
				sumArray(items.value.filter(item => item.categoryId == id), 'weightLoss'),
				sumArray(items.value, 'weightLoss')
			)
		})
	})
	return arrayLoss
})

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
const rowClass = (row: any) => {
	return row.item.isRecyclable ? {
		class: 'bg-lime-lighten-5'
	} : ''
}
onMounted(() => {
	useEntry().entryStatuses()
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				variant="flat"
				rounded
				:text="$t('close')"
				@click="emit('close')"
			/>
			<div>សរុបសម្រាប់ការងារជាង</div>
		</template>
		<template #append>
			<v-sheet
				width="45"
				class="d-flex bg-indigo rounded-xl justify-center py-1"
			>
				{{ cast.remark }}
			</v-sheet>
			<span>{{ cast.entryNumber }}</span>
		</template>
	</v-toolbar>
	<v-stepper
		mandatory
		v-model="step"
	>
		<template #default="{prev, next}">
			<v-stepper-header>
				<template
					v-for="n in steps"
					:key="`${n}-step`"
				>
					<v-stepper-item
						class="pa-4"
						:icon="n.icon"
						:value="n.value"
					>
						{{ n.title }}
					</v-stepper-item>
				</template>
			</v-stepper-header>
			
			<v-stepper-window class="ma-0">
				<v-stepper-window-item
					value="jewelry"
				>
					<v-sheet
						class="border-b d-flex flex-wrap align-content-start pa-2 ga-2 overflow-y-auto"
						:height="$vuetify.display.height - 160"
					>
						<template
							v-for="jw in jewelries"
						>
							<v-card
								class="pa-1 text-body-2"
								border
								width="355"
								variant="text"
							
							
							>
								<div class="d-flex flex-row ga-1 pb-1">
									<div class="d-flex flex-column ga-1 flex-fill">
										<v-badge
											bordered
											inline
											color="error"
											:content="$t('broken')"
											:model-value="jw.manufacturingStageStatus == 'BROKEN'"
										>
											<div class="text-primary py-1">{{
													jw.jewelryCode
												}}
											</div>
										</v-badge>
										<LogicCustomer
											:id="jw.customerId"
											#="{customerName, group}"
										>
											<div class="text-caption pl-1">
												<b>{{ group }}</b>
												<span>-{{ customerName }}</span>
											</div>
										</LogicCustomer>
										<div class="pl-1">ទម្ងន់កាត់៖ <b class="text-accent">{{
												formatNum(jw.weightResult)
											}}</b></div>
										<div class="pl-1">ទម្ងន់ចុងក្រោយ៖ <b class="text-primary">{{
												formatNum(jw.lastJewelryUpdatedWeight)
											}}</b></div>
									</div>
									<v-img
										rounded
										width="140"
										height="120"
										:lazy-src="useImageUrl(jw.avatarUrl, 45, 45)"
										:src="useImageUrl(jw.avatarUrl, 220, 220)"
									>
										<template v-slot:placeholder>
											<div class="d-flex align-center justify-center fill-height">
												<v-progress-circular
													color="grey-lighten-4"
													indeterminate
												></v-progress-circular>
											</div>
										</template>
									</v-img>
								</div>
								
								<LogicJewelryStage
									:value="jw.manufacturingStage"
									#default="{stageMap}"
								>
									<v-divider/>
									<v-card-actions
										v-if="stageMap"
										class="text-center d-flex flex-row justify-space-evenly rounded align-center"
									>
										<v-spacer></v-spacer>
										<v-icon
											:color="stageMap.color"
											:icon="stageMap.icon"
										/>
										<span>{{ stageMap.title ? $t(stageMap?.title) : '' }}</span>
										<v-spacer></v-spacer>
										<v-divider vertical/>
										<v-spacer></v-spacer>
										<v-sheet width="80">
											<v-progress-linear
												:color="jw.isFinished ?'success': 'accent'"
												:model-value="100"
												:height="30"
												:striped="!jw.isFinished"
											>
												<template #default>
													<span
														v-if="jw.isFinished"
														class="text-caption text-white"
													>បិទបញ្ចប់</span>
												</template>
											</v-progress-linear>
										</v-sheet>
										<v-spacer></v-spacer>
										<!--										<v-chip-->
										<!--											label-->
										<!--											size="small"-->
										<!--											color="success"-->
										<!--											v-if=" jw.isFinished "-->
										<!--										>-->
										<!--											<v-icon-->
										<!--												icon="mdi-label"-->
										<!--												start-->
										<!--											></v-icon>-->
										<!--											បិទបញ្ចប់-->
										<!--										</v-chip>-->
									</v-card-actions>
								</LogicJewelryStage>
							</v-card>
						</template>
					</v-sheet>
				</v-stepper-window-item>
				<v-stepper-window-item
					value="entry"
				>
					<v-row
						class="ma-0 ga-0"
						dense
						no-gutters
					>
						<v-col
							cols="10"
							class="pa-0 ma-0"
						>
							<v-data-table-virtual
								
								hover
								density="compact"
								fixed-header
								class="text-body-2 flex-fill border"
								:headers
								:height="$vuetify.display.height - 110"
								:items
								:loading="status == 'pending'"
								:row-props="rowClass"
								@click:row="detailEntry"
							>
								<template #loading>
									<UtilLoading/>
								</template>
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
									<div class="py-0 d-flex flex-column align-start">
										<div
											class="d-flex flex-row ga-1 align-center"
											:class="item.isRecyclable ? 'text-accent':''"
										>
											<b
												class="text-caption font-weight-bold"
											>{{ value }}</b>
											<v-icon
												v-if="item.isRecyclable"
												size="small"
												icon="$debris"
											/>
										</div>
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
										<div v-else-if="item.isClosable && item.isRecyclable">
											<v-chip
												color="primary"
												label
												size="small"
												:text="$t('canPutEntryDebris')"
												append-icon="mdi-lock-open-variant-outline"
											/>
										</div>
									</div>
								</template>
								<template #item.status="{item}">
									<div
										class="d-flex flex-column align-center justify-center ga-1 text-caption py-4 px-4"
										:class="`bg-${statusMap[item.status]?.color}`"
									>
										<span>{{ statusMap[item.status]?.title }}</span>
										<v-icon :icon="statusMap[item.status]?.icon"/>
									</div>
								
								</template>
								<template #item.progress="{item}">
									<v-progress-circular
										:model-value="percent(item.totalProgress, item.totalCount)"
										:rotate="360"
										:size="55"
										:width="8"
										:color="colorPercent(percent(item.totalProgress, item.totalCount))"
									>
										<template v-slot:default>
											<span class="text-caption">
												<b>{{ item.totalProgress }}</b><span>/{{ item.totalCount }}</span>
											</span>
										</template>
									</v-progress-circular>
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
									<div class="text-indigo d-flex flex-column align-center justify-center text-caption ga-1">
										<v-icon icon="mdi-layers-plus"/>
										<div>{{ column.title }}</div>
									</div>
								</template>
								<template #item.weightComplement="{value}">
									<span
										v-if="value"
										class="text-indigo font-weight-bold"
									>+ {{ formatNum(value) }}</span>
								</template>
								<!--<editor-fold desc="WeightReturn">-->
								<template #header.weight="{column}">
									<div class="text-caption bg-indigo pa-2 font-weight-bold ma-0 pa-0 border-s">{{
											column.title
										}}
										<v-icon icon="mdi-arrow-top-right-bold-box"></v-icon>
									</div>
								
								</template>
								<template #header.weightInit="{column}">
									<div class="text-indigo d-flex  align-center ma-0 pa-0 border-s fill-height pl-2">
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
									<div class="text-body-2 d-flex flex-row align-center ma-0 pa-0 fill-height">
										<strong>{{ column.title }}</strong>
									</div>
								</template>
								<template #item.weightUpdate="{value}">
									<div class="d-flex flex-column justify-center ma-0 pa-0  fill-height">
										<span
											class="text-body-2 font-weight-bold"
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
										<span class="text-body-2 text-error font-weight-bold">{{
												formatNum(value)
											}}</span>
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
									<div class="text-caption bg-error pa-2 font-weight-bold ma-0 pa-0 border-s">{{
											column.title
										}}
										<v-icon icon="mdi-alert-octagram-outline"></v-icon>
									</div>
								
								</template>
								<template #header.weightLoss="{column}">
									<div class="text-error d-flex flex-row align-center ma-0 pa-0 border-s fill-height pl-2">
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
										class="text-error d-flex flex-row justify-end text-caption text-end"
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
							
							</v-data-table-virtual>
						</v-col>
						<v-col
							class="bg-indigo-lighten-5 pa-2 d-flex flex-column ga-2"
							cols="2"
						>
							<h5>{{ $t('total') }}</h5>
							<ChartBar
								:data="totalLoss"
								variant="text"
							/>
							<div class="d-flex flex-row ga-1"><h5 class="text-accent">បញ្ជីកម្ទេចត្រូវទូទាត់♻</h5>
								<span class="text-caption">(x{{
										availableEntryToCreateStatement.length
									}})</span></div>
							<v-list
								class="py-0 text-body-2"
								density="compact"
								lines="one"
							>
								<v-list-item-subtitle>
									<template #default>
										<div class="ma-2">ផ្តល់</div>
									</template>
								</v-list-item-subtitle>
								<v-divider/>
								<v-list-item class="my-0">
									<template #prepend>
										<div>ទម្ងន់គ្រឿង៖</div>
									</template>
									<template #append>
										<v-chip
											size="small"
											variant="flat"
											color="primary"
										>{{ formatNum(sumArray(availableEntryToCreateStatement, 'weightInit')) }}
										</v-chip>
									</template>
								</v-list-item>
								<v-list-item class="my-0 py-0">
									<template #prepend>
										<div>សល់៖</div>
									</template>
									<template #append>
									<span
									>{{ formatNum(sumArray(availableEntryToCreateStatement, 'weightSpare')) }}
									</span>
									</template>
								</v-list-item>
								<v-list-item class="my-0 py-0">
									<template #prepend>
										<div>ត្បូង៖</div>
									</template>
									<template #append>
									<span
									>{{ formatNum(sumArray(availableEntryToCreateStatement, 'weightAddedStone')) }}
									</span>
									</template>
								</v-list-item>
								<v-list-item class="my-0">
									<template #prepend>
										<div>វត្ថធាតុ៖</div>
									</template>
									<template #append>
									<span
									>{{ formatNum(sumArray(availableEntryToCreateStatement, 'weightAddedMaterial')) }}
									</span>
									</template>
								</v-list-item>
								<v-list-item-subtitle>
									<template #default>
										<div class="ma-2">ទទួល</div>
									</template>
								</v-list-item-subtitle>
								<v-divider/>
								<v-list-item class="my-0">
									<template #prepend>
										<div>ទម្ងន់គ្រឿង៖</div>
									</template>
									<template #append>
										<v-chip
											size="small"
											variant="flat"
											color="success"
										>{{ formatNum(sumArray(availableEntryToCreateStatement, 'weightUpdate')) }}
										</v-chip>
									</template>
								</v-list-item>
								<v-list-item class="my-0 py-0">
									<template #prepend>
										<div>ត្បូង៖</div>
									</template>
									<template #append>
									<span
									>{{ formatNum(sumArray(availableEntryToCreateStatement, 'weightRemainingStone')) }}
									</span>
									</template>
								</v-list-item>
								<v-list-item class="my-0">
									<template #prepend>
										<div>វត្ថធាតុ៖</div>
									</template>
									<template #append>
										<v-spacer/>
										<span class="text-caption">លាយកម្ទេច♻៖</span>
										<v-sheet
											min-width="50"
											size="x-small"
											class="text-caption bg-accent mx-2 rounded-xl  text-center"
										>
										<span>{{
												formatNum(
													sumArray(availableEntryToCreateStatement,
														'weightRemainingMaterialAudit')
												)
											}}</span>
										</v-sheet>
										<b
											class="text-primary"
										>{{
												formatNum(sumArray(availableEntryToCreateStatement, 'weightRemainingMaterial'))
											}}
										</b>
									</template>
								</v-list-item>
								<v-divider/>
								<v-list-item-subtitle>
									<template #default>
										<div class="ma-2 text-error font-weight-bold">បាត់បង់</div>
									</template>
								</v-list-item-subtitle>
								<v-divider/>
								<v-list-item class="my-0">
									<template #prepend>
										<div>
										<span v-if="sumArray(availableEntryToCreateStatement, 'weightLoss') < 0">{{
												$t('over')
											}}</span>
											<span v-else>
												បាត់
										</span>៖
										</div>
									</template>
									<template #append>
										<v-chip
											size="small"
											variant="flat"
											color="error"
										>{{
												formatNum(Math.abs(sumArray(availableEntryToCreateStatement, 'weightLoss')))
											}}
										</v-chip>
									</template>
								</v-list-item>
							</v-list>
						</v-col>
						<v-spacer/>
					</v-row>
				</v-stepper-window-item>
			</v-stepper-window>
			<v-stepper-actions
				class="pa-2"
				:disabled="false"
			>
				<template #prev>
					<v-btn
						@click="prev"
						v-if="step == 'entry'"
					>
						prev
					</v-btn>
					<v-btn
						v-else
						@click="emit('close')"
					>
						close
					</v-btn>
				</template>
				<template #next>
					<v-btn
						@click="next"
						v-if="step == 'jewelry'"
					>
						next
					</v-btn>
					<template v-else>
						<v-btn
							v-if="statementState=='check' || statementState=='available'"
							:disabled="availableEntryToCreateStatement.length == 0"
							variant="elevated"
							color="primary"
							append-icon="mdi-cart-arrow-down"
							@click="emit('selected', availableEntryToCreateStatement)"
						>ដាក់ចូលបញ្ជីកម្ទេច
						</v-btn>
						<v-alert
							min-width="330"
							max-width="400"
							variant="tonal"
							density="compact"
							border="start"
							close-icon="$warning"
							color="error"
							v-if="!statementState"
						>
							<template #text>
								<span class="text-body-2">បញ្ចប់គ្រឿងក្នុងពុម្ភសិន មុនបង្កើតបញ្ជីកម្ទេច!</span>
							</template>
							<template #append>
								<v-icon
									size="small"
									icon="$warning"
								/>
							</template>
						</v-alert>
					</template>
				</template>
			</v-stepper-actions>
		</template>
	</v-stepper>
	<v-dialog
		width="auto"
		v-model="dialog"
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