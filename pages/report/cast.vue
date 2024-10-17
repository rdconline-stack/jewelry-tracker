<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const route = useRoute();
const {currentRoute} = useRouter();

const filter = ref<any>({});

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
	},
	{
		title: $t('castNumber'),
		key: 'remark',
		sortable: false,
		align: 'center',
		width: 20
	},
	{
		title: $t('entryNumber'),
		key: 'entryNumber',
		sortable: false
	},
	{
		title: $t('material'),
		key: 'material',
		sortable: false,
		align: 'center',
		width: 120
	},
	{
		title: $t('date'),
		key: 'date',
		align: 'center',
		sortable: false,
		children: [
			{
				title: $t('cast'),
				key: 'updatedProgressAt',
				sortable: false,
				align: 'center',
				width: 130
			},
			{
				title: $t('close'),
				key: 'closedProgressAt',
				sortable: false,
				align: 'center',
				width: 130
			},
		]
	},
	{
		title: $t('quantity'),
		sortable: false,
		align: 'center',
		key: 'quantity',
		children: [
			{
				title: $t('broken'),
				key: 'totalBroken',
				sortable: false,
				align: 'center'
			},
			{
				title: $t('cut'),
				key: 'totalCut',
				sortable: false,
				align: 'center'
			},
			{
				title: $t('finished'),
				key: 'totalFinished',
				sortable: false,
				align: 'center'
			},
			{
				title: $t('total'),
				key: 'totalCount',
				sortable: false,
				align: 'center'
			}
		]
	},
	{
		title: $t('castProgress'),
		sortable: false,
		align: 'center',
		key: 'cast',
		children: [
			{
				title: $t('wax'),
				key: 'weightWax',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightWax)
			},
			{
				title: $t('use'),
				key: 'weightActual',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightActual)
			},
			{
				title: $t('result'),
				key: 'weightResult',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightResult)
			},
			{
				title: $t('debris'),
				key: 'weightDebris',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightDebris)
			},
			{
				title: $t('clean'),
				key: 'weightClean',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightClean)
			},
			{
				title: $t('shake'),
				key: 'weightShake',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightShake)
			},
			{
				title: $t('root'),
				key: 'weightRoot',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightRoot)
			},
			{
				title: $t('jw'),
				key: 'weightJewelry',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightJewelry)
			},
		],
	},
	{
		title: $t('jw') + $t('cut'),
		key: 'weightJewelryCut',
		align: 'center',
		sortable: false,
		width: 180,
		value: (item: any) => formatNumber(item.weightJewelryCut)
	},
	{
		title: $t('loss'),
		key: 'loss',
		align: 'center',
		sortable: false,
		children: [
			{
				title: $t('cast'),
				key: 'castWeightLoss',
				align: 'center',
				sortable: false,
				width: 95,
				value: (item: any) => formatNumber(item.castWeightLoss)
			},
			{
				title: $t('entry'),
				key: 'entryWeightLoss',
				align: 'center',
				sortable: false,
				width: 95,
				value: (item: any) => formatNumber(item.entryWeightLoss)
			},
			{
				title: $t('total'),
				key: 'totalWeightLoss',
				align: 'center',
				sortable: false,
				width: 95,
				value: (item: any) => formatNumber(item.totalWeightLoss)
			},
		]
	},


])

const items = ref([
	{
		index: 1,
		remark: 11,
		entryNumber: 'CST242610',
		materialCode: 'S',
		netLevel: 100,
		updatedProgressAt: new Date('09-10-2024').toDateString(),
		closedProgressAt: new Date('09-25-2024').toDateString(),
		weightWax: 21,
		weightActual: 779,
		weightResult: 2321,
		weightDebris: 0,
		weightClean: 2321,
		weightShake: 2321,
		weightRoot: 1700,
		weightJewelry: 621,
		weightJewelryCut: 621,
		weightMaterialAudit: 0,
		
		totalCount: 5,
		totalBroken: 0,
		totalCut: 0,
		totalFinished: 0,
		
		
		castWeightLoss: 0,
		entryWeightLoss: 0,
		totalWeightLoss: 0,
	},
	{
		index: 2,
		remark: 0,
		entryNumber: 'CST242611',
		materialCode: 'K',
		netLevel: 45,
		updatedProgressAt: new Date('09-10-2024').toDateString(),
		closedProgressAt: new Date('09-25-2024').toDateString(),
		weightWax: 0,
		weightActual: 779,
		weightResult: 779,
		weightDebris: 0,
		weightClean: 779,
		weightShake: 779,
		weightRoot: 0,
		weightJewelry: 779,
		weightJewelryCut: 779,
		weightMaterialAudit: 0,
		
		castWeightLoss: 0,
		entryWeightLoss: 0,
		totalWeightLoss: 0,
	},
	{
		index: 3,
		remark: 12,
		entryNumber: 'CST242610',
		materialCode: 'K',
		netLevel: 70,
		updatedProgressAt: new Date('09-10-2024').toDateString(),
		closedProgressAt: new Date('09-25-2024').toDateString(),
		weightWax: 21,
		weightActual: 779,
		weightResult: 2321,
		weightDebris: 0,
		weightClean: 2321,
		weightShake: 2321,
		weightRoot: 1700,
		weightJewelry: 621,
		weightJewelryCut: 621,
		weightMaterialAudit: 0,
		
		totalCount: 5,
		totalBroken: 0,
		totalCut: 0,
		totalFinished: 0,
		
		
		castWeightLoss: 0,
		entryWeightLoss: 0,
		totalWeightLoss: 0,
	},
	{
		index: 4,
		remark: 13,
		entryNumber: 'CST242610',
		materialCode: 'K',
		netLevel: 70,
		updatedProgressAt: new Date('09-10-2024').toDateString(),
		closedProgressAt: new Date('09-25-2024').toDateString(),
		weightWax: 21,
		weightActual: 779,
		weightResult: 2321,
		weightDebris: 0,
		weightClean: 2321,
		weightShake: 2321,
		weightRoot: 1700,
		weightJewelry: 621,
		weightJewelryCut: 621,
		weightMaterialAudit: 0,
		
		totalCount: 5,
		totalBroken: 0,
		totalCut: 0,
		totalFinished: 0,
		
		
		castWeightLoss: 0,
		entryWeightLoss: 0,
		totalWeightLoss: 0,
	},
])

const refresh = () => {
	useUtil().testJson(filter.value);
}


onMounted(() => {
	watch(
		() => route.query || currentRoute.value.name === 'report-entry-detail',
		async query => {
			filter.value = await {...filter.value, ...query};
			await refresh();
		}
	)
})
</script>

<template>
	<teleport to="#report-cast">
		<div></div>
	</teleport>
	<v-data-table-server
		hover
		density="compact"
		:headers
		:height="$vuetify.display.height - 250"
		:items
		:items-length="items.length"
		:items-per-page-text="$t('itemsPerPageText')"
		fixed-header
		color="indigo"
		class="text-body-2"
	>
		<template #no-data>
			<UtilEmpty/>
		</template>
		
		<template #item.index="{value}">
			<b>{{ value }}.</b>
		</template>
		<template #header.remark="{column}">
			<div class="d-flex align-center ga-1 justify-center">
				<v-icon icon="mdi-tag-multiple"/>
				<div>{{ column.title }}</div>
			</div>
		</template>
		<template #item.remark="{value}">
			<div class="d-flex align-center ga-1 my-1">
				<v-sheet
					width="40"
					height="40"
					class="d-flex align-center justify-center bg-indigo my-1 rounded-circle font-weight-bold"
					:class="{'bg-deep-orange': value === 0}"
				>
					{{ value }}
				</v-sheet>
				<span
					v-if="value === 0"
					class="text-caption font-weight-bold font-italic"
				>{{ $t('castHand') }}</span>
			</div>
		</template>
		
		<template #item.entryNumber="{value}">
			<div class="font-weight-bold text-indigo">{{ value }}</div>
		</template>
		
		<template #header.material="{column}">
			<v-sheet
				class="fill-height d-flex align-center justify-center ga-1 border-b border-e"
			>
				<v-icon icon="mdi-water-percent"/>
				<span>{{ column.title }}</span>
			</v-sheet>
		</template>
		<template #item.material="{item}">
			<v-sheet class="d-flex align-center justify-center border-e fill-height">
				<UtilMaterialView
					:code="item.materialCode"
					:level="item.netLevel"
				/>
			</v-sheet>
		</template>
		<template #header.date={column}>
			<v-sheet
				class="fill-height d-flex align-center justify-center ga-2 border-b border-e font-weight-bold"
			>
				<v-icon icon="mdi-calendar-sync"/>
				<span>{{ column.title }}</span>
			</v-sheet>
		</template>
		<template #header.quantity={column}>
			<v-sheet
				class="fill-height d-flex align-center justify-center ga-2 border-b border-e font-weight-bold"
			>
				<v-icon icon="mdi-counter"/>
				<span class="font-weight-bold">{{ column.title }}</span>
			</v-sheet>
		</template>
		<template #header.totalBroken="{column}">
			<span class="text-error">
				{{ column.title }}
			</span>
		</template>
		<template #item.totalBroken="{value}">
			<span class="text-error">
				{{ value }}
			</span>
		</template>
		
		<template #header.totalCount="{column}">
			<div class="d-flex align-center justify-center font-weight-bold border-e fill-height text-indigo px-1">
				{{ column.title }}
			</div>
		</template>
		<template #item.totalCount="{value}">
			<div class="d-flex align-center justify-center font-weight-bold border-e fill-height text-indigo">{{
					value
				}}
			</div>
		</template>
		<template #header.closedProgressAt={column}>
			<v-sheet
				class="fill-height d-flex align-center justify-center ga-2 border-b border-e font-weight-bold"
			>
				<span>{{ column.title }}</span>
			</v-sheet>
		</template>
		
		<template #item.updatedProgressAt="{value}">
			<UtilDateView
				:date="value"
				format="DD/MM/YY"
			/>
		</template>
		<template #item.closedProgressAt="{value}">
			<div
				class="text-end text-indigo font-weight-bold border-e justify-end fill-height d-flex pr-1 align-center"
			>
				<UtilDateView
					:date="value"
					format="DD/MM/YY"
				/>
			</div>
		</template>
		<template #item.weightJewelry="{value}">
			{{ value }}
		</template>
		
		<template #header.cast="{column}">
			<v-sheet
				class="fill-height d-flex align-center justify-center ga-2 border-b font-weight-bold"
			>
				<v-icon icon="mdi-fire"/>
				<span>{{ column.title }}</span>
			</v-sheet>
		</template>
		
		<template #header.weightJewelryCut="{column}">
			<v-sheet
				class="fill-height d-flex align-center justify-center ga-2 border-s border-e border-b font-weight-bold"
			>
				<v-icon icon="mdi-check"/>
				<span>{{ column.title }}</span>
			</v-sheet>
		</template>
		<template #item.weightJewelryCut="{value}">
			<v-sheet
				class="fill-height d-flex align-center justify-center border-s border-e font-weight-bold"
			>
				{{ value }}
			</v-sheet>
		</template>
		<template #header.totalWeightLoss="{column}">
			<span class="text-error">{{ column.title }}</span>
		</template>
		<template #item.totalWeightLoss="{value}">
			<span class="text-error">{{ value }}</span>
		</template>
		<template #header.entryWeightLoss="{column}">
			<span>{{ column.title }}</span>
		</template>
		<template #item.entryWeightLoss="{value}">
			{{ value }}
		</template>
	</v-data-table-server>
</template>

<style scoped>

</style>