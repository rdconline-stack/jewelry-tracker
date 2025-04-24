<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const prop = defineProps<{
	item: any
}>()

const emit = defineEmits<{
	(e: 'close', res?: any): void,
}>();
const {
	data,
	status
} = useLazyAsyncData(`entryBy${prop.item.id}`, async () => await useEntry().listByCastId(prop.item.id));
const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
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
				title: $t('material'),
				key: 'weightRemainingMaterial',
				sortable: false
			}, {
				title: $t('debris'),
				key: 'weightRemainingMaterialAudit',
				sortable: false
			},
			{
				title: $t('stone'),
				key: 'weightRemainingStone',
				sortable: false
			},
		]
	},
	// {
	// 	title: $t('weight') + $t('loss'),
	// 	key: 'weightLoss',
	// 	sortable: false,
	// 	align: 'center',
	// 	children: [
	// 		{
	// 			title: $t('weightLoss'),
	// 			key: 'weightLoss',
	// 			sortable: false
	// 		}, {
	// 			title: $t('lossPercent'),
	// 			key: 'lossPercent',
	// 			sortable: false
	// 		},
	// 		{
	// 			title: $t('remainingAuditPercent'),
	// 			key: 'remainingAuditPercent',
	// 			sortable: false
	// 		},
	// 		{
	// 			title: $t('lossRemainingAuditPercent'),
	// 			key: 'lossRemainingAuditPercent',
	// 			sortable: false
	// 		}
	// 	]
	// },
	// {
	// 	title: $t('action'),
	// 	key: 'action',
	// 	sortable: false,
	// 	value: (item: any) => item
	// },
];

const statusMap = useState<any>('entryStatusMap', () => {
	return {}
});
const getTotalProgress = (finished: number, total: number) => {
	return (finished / total) * 100;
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
		@close="emit('close')"
	>
		<v-sheet
			min-height="600"
			min-width="800"
			v-if="status == 'pending'"
		>
			<UtilLoading/>
		</v-sheet>
		<div v-if="status  == 'success'">
			<v-data-table-virtual
				hover
				density="compact"
				fixed-header
				class="text-body-2"
				:headers
				:height="700"
				:items="data"
			>
				<template #no-data>
					<UtilEmpty/>
				</template>
				<template #item.index="{index}">
					<b>{{ index + 1 }}.</b>
				</template>
				<template #item.entryNumber="{item, value}">
					<div class="py-2 d-flex flex-column">
						<b class="text-caption font-weight-bold">{{ value }}</b>
						<LogicEntryCategory
							v-if="item.categoryId"
							:id="item.categoryId"
							#="{title, color}"
						>
							<span :class="`text-${color}`">{{ title }}</span>
						</LogicEntryCategory>
					</div>
				</template>
				<template #item.status="{value}">
					<div
						class="d-flex flex-column align-center justify-center ga-1 text-caption py-3 px-4"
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
				<!--<editor-fold desc="WeightGive">-->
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
						class="text-indigo d-flex flex-row align-center text-caption"
						v-tooltip="'លស់ឫគ្រឿងបន្ថែម'"
					>
						<strong>{{ column.title }}</strong>
					</div>
				</template>
				<template #item.weightRemainingMaterial="{value}">
					<div
						class="d-flex flex-column align-center text-caption"
						v-if="value"
					>
						<span class="text-body-2 text-indigo">{{ formatNum(value) }}</span>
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
			</v-data-table-virtual>
		</div>
	</UtilDialogCard>
</template>

<style scoped>

</style>