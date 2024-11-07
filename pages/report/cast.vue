<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {useDebounceFn} from "@vueuse/core";
const route = useRoute();
const {currentRoute} = useRouter();
const filter = ref<any>({
	isNet: false
});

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
				key: 'completedAt',
				sortable: false,
				align: 'center',
				width: 130
			},
			{
				title: $t('close'),
				key: 'progressUpdatedAt',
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
				title: $t('clean'),
				key: 'weightClean',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.weightClean)
			},
			{
				title: $t('debris'),
				key: 'castWeightDebris',
				sortable: false,
				align: 'center',
				width: 90,
				value: (item: any) => formatNumber(item.castWeightDebris)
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
				key: 'castWeightTotalLoss',
				align: 'center',
				sortable: false,
				width: 95,
				value: (item: any) => formatNumber(item.castWeightTotalLoss)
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
				value: (item: any) => formatNumber(item.castWeightTotalLoss + item.entryWeightLoss)
			},
		]
	},


])
const url = ref<string>('/api/report/service/cast_track');
const itemsPerPage = ref(25);
const currentPage = ref(1);
const refBtn = ref();
const refresh = () => {
	if (refBtn.value) {
		refBtn.value.click()
	}
}
const updateFilter = (event: any) => {
	if (event) {
		filter.value = {...filter.value, ...event};
		refresh();
	}
}
const throttleSearch = useDebounceFn(refresh, 1200)
onMounted(() => {
	watch(
		() => route.query || currentRoute.value.name === 'report-entry-detail',
		async query => {
			filter.value = await {...filter.value, ...query};
			await refresh();
		}
	)
})
</script >

<template >
	<teleport to="#report-cast">
		<client-only>

			<div class="d-flex flex-row ga-1 align-center">
					<v-checkbox
						v-model="filter.isNet"
						@update:model-value="refresh"
						label="24K"
						class="ma-0 pa-0 font-weight-bold"
						color="indigo"
						density="comfortable"
						hide-details
					></v-checkbox >
					<v-responsive
						min-width="200"
					>
						<v-text-field
							density="comfortable"
							variant="outlined"
							append-inner-icon="mdi-magnify"
							:placeholder="$t('search')"
							v-model="filter.search"
							hide-details
							@update:model-value="throttleSearch"
						/>
					</v-responsive >
					<v-btn
						variant="text"
						icon="mdi-sort-variant"
					/>
				</div >
		</client-only>
	</teleport >
	<UtilTableServer
		:item-per-page="itemsPerPage"
		:url
		#default="{items, loading, pagination, handlerPagination, summary, onFilter}"
	>
		<v-data-table-server
			hover
			density="compact"
			fixed-footer
			:headers
			:height="$vuetify.display.height - 270"
			:items-per-page-text="$t('itemsPerPageText')"
			:loading
			:items
			:items-length="pagination?.totalRecord || 0"
			@update:itemsPerPage="handlerPagination({limit: $event})"
			@update:page="handlerPagination({page: $event})"
			@update:sortBy="handlerPagination({sortBy: $event})"
			fixed-header
			color="indigo"
			class="text-body-2"
		>
			<template #no-data>
				<UtilEmpty />
			</template >
			
			<template #item.index="{value}">
				<b >{{ value }}.</b >
			</template >
			<template #header.remark="{column}">
				<div class="d-flex align-center ga-1 justify-center">
					<v-icon icon="mdi-tag-multiple"/>
					<div >{{ column.title }}</div >
				</div >
			</template >
			<template #item.remark="{value}">
				<div class="d-flex align-center ga-1 my-1">
					<v-sheet
						width="40"
						height="40"
						class="d-flex align-center justify-center bg-indigo my-1 rounded-circle font-weight-bold"
						:class="{'bg-deep-orange': value === 0}"
					>
						{{ value }}
					</v-sheet >
					<span
						v-if="value === 0"
						class="text-caption font-weight-bold font-italic"
					>{{ $t('castHand') }}</span >
				</div >
			</template >
			
			<template #item.entryNumber="{value}">
				<div class="font-weight-bold text-indigo">{{ value }}</div >
			</template >
			
			<template #header.material="{column}">
				<v-sheet
					class="fill-height d-flex align-center justify-center ga-1 border-b border-e"
				>
					<v-icon icon="mdi-water-percent"/>
					<span >{{ column.title }}</span >
				</v-sheet >
			</template >
			<template #item.material="{item}">
				<v-sheet class="d-flex align-center justify-center border-e fill-height">
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</v-sheet >
			</template >
			<template #header.date={column}>
				<v-sheet
					class="fill-height d-flex align-center justify-center ga-2 border-b border-e font-weight-bold"
				>
					<v-icon icon="mdi-calendar-sync"/>
					<span >{{ column.title }}</span >
				</v-sheet >
			</template >
			<template #header.quantity={column}>
				<v-sheet
					class="fill-height d-flex align-center justify-center ga-2 border-b border-e font-weight-bold"
				>
					<v-icon icon="mdi-counter"/>
					<span class="font-weight-bold">{{ column.title }}</span >
				</v-sheet >
			</template >
			<template #header.totalBroken="{column}">
			<span class="text-error">
				{{ column.title }}
			</span >
			</template >
			<template #item.totalBroken="{value}">
			<span class="text-error">
				{{ value }}
			</span >
			</template >
			
			<template #header.totalCount="{column}">
				<div class="d-flex align-center justify-center font-weight-bold border-e fill-height text-indigo px-1">
					{{ column.title }}
				</div >
			</template >
			<template #item.totalCount="{value}">
				<div class="d-flex align-center justify-center font-weight-bold border-e fill-height text-indigo">{{
						value
																												  }}
				</div >
			</template >
			<template #header.completedAt={column}>
				<v-sheet
					class="fill-height d-flex align-center justify-center ga-2 border-b border-e font-weight-bold"
				>
					<span >{{ column.title }}</span >
				</v-sheet >
			</template >
			
			<template #item.completedAt="{value}">
				<UtilDateView
					:date="value"
					format="DD/MM/YY"
				/>
			</template >
			<template #item.progressUpdatedAt="{value}">
				<div
					class="text-end text-indigo font-weight-bold border-e justify-end fill-height d-flex pr-1 align-center"
				>
					<UtilDateView
						:date="value"
						format="DD/MM/YY"
					/>
				</div >
			</template >
			<template #item.weightJewelry="{value}">
				{{ value }}
			</template >
			
			<template #header.cast="{column}">
				<v-sheet
					class="fill-height d-flex align-center justify-center ga-2 border-b font-weight-bold"
				>
					<v-icon icon="mdi-fire"/>
					<span >{{ column.title }}</span >
				</v-sheet >
			</template >
			
			<template #header.weightJewelryCut="{column}">
				<v-sheet
					class="fill-height d-flex align-center justify-center ga-2 border-s border-e border-b font-weight-bold"
				>
					<v-icon icon="mdi-check"/>
					<span >{{ column.title }}</span >
				</v-sheet >
			</template >
			<template #item.weightJewelryCut="{value}">
				<v-sheet
					class="fill-height d-flex align-center justify-center border-s border-e font-weight-bold"
				>
					{{ value }}
				</v-sheet >
			</template >
			<template #header.totalWeightLoss="{column}">
				<span class="text-error">{{ column.title }}</span >
			</template >
			<template #item.totalWeightLoss="{value}">
				<span class="text-error">{{ value }}</span >
			</template >
			<template #header.entryWeightLoss="{column}">
				<span >{{ column.title }}</span >
			</template >
			<template #item.entryWeightLoss="{value}">
				{{ value }}
			</template >
			<template #tfoot>
				<tfoot v-if="summary">
				<tr class="bg-white">
					<td colspan="6" align="right" class="border-t-md border-b-md">សរុប</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md text-red">{{ formatNumber(summary?.totalBroken) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.totalCut) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.totalFinished) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md text-primary">{{ formatNumber(summary?.totalCount) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightWax) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightActual) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightResult) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightClean) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.castWeightDebris) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightShake) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightRoot) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightJewelry) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.weightJewelryCut) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.castWeightTotalLoss) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md">{{ formatNumber(summary?.entryWeightLoss) }}</td>
					<td align="center" class="font-weight-bold border-t-md border-b-md text-red">{{ formatNumber(summary?.castWeightTotalLoss + summary?.entryWeightLoss) }}</td>
				</tr>
				</tfoot>
			</template>
		</v-data-table-server >
		<button
			class="d-none"
			ref="refBtn"
			@click="onFilter(filter)"
		></button >
	</UtilTableServer >
</template >

<style scoped>

</style >