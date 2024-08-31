<script
	setup
	lang="ts"
>
import type {EntryWithWeight} from "~/types/report";
import type {Header} from "~/types/type";
import type {Pagination} from "~/types/pagination";
import {Radar} from 'vue-chartjs'

const dialog = ref(false);
const summary = shallowRef<any>({})
const headers: Header[] = [
	{
		title: $t('index'),
		key: 'index',
		width: 30,
		sortable: false,
		align: 'center'
	},
	{
		title: $t('type'),
		key: 'categoryId',
		width: 120
	},
	// {
	// 	title: $t('entry'),
	// 	key: 'entryNumber',
	// },
	// {
	// 	title: $t('photo'),
	// 	key: 'photoUrls',
	// 	align: 'center',
	// 	width: 100,
	// 	sortable: false
	// },
	{
		title: $t('createdAt'),
		key: 'createdAt',
		align: 'center',
		width: 200
	},
	// {
	// 	title: $t('updatedAt'),
	// 	key: 'updatedAt',
	// 	align: 'center',
	// 	width: 200
	// },
	{
		title: $t('weightInit'),
		key: 'weightInit',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('weightJeweller'),
		key: 'weightJeweller',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('weightSpare'),
		key: 'weightSpare',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('add'),
		key: 'weightAdded',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('remain'),
		key: 'weightRemaining',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('weightUpdate'),
		key: 'weightUpdate',
		align: 'end',
		sortable: false,
		value: (item: EntryWithWeight) => {
			return item.weightLoss;
		}
	},

];
const tableOptions = [
	{label: 'byCategory'},
	{label: 'byMaterial'},
	{label: 'abnormal'},
	{label: 'byCategory'},
	{label: 'detail'},
];

interface JResponse {
	records: EntryWithWeight[],
	pagination: Pagination,
	summary: any
}

const filter = ref<any>({
	isClosed: true
});
const route = useRoute()
watch(
	() => route.query,
	query => {
		filter.value = {...query, isClosed: true};
		refresh();
	}
)
const {
	data,
	status,
	refresh
} = await useLazyAsyncData<JResponse>('serviceEntryList', () => useEntry().list(filter.value))
const loading = ref(false);
const total = ref(0);
// const total = (fieldName: string) => useSum(items.value.map((element: any) => element[fieldName])).value;
const fetchData = () => {
	loading.value = true;
	summary.value = {
		init: total('weightInit'),
		jeweller: total('weightJeweller'),
		spare: total('weightSpare'),
		add: total('add'),
		remain: total('remain'),
		loss: total('weightLoss'),
		
	}
	setInterval(() => {
		loading.value = false
	}, 700)
}
const colorWarn = (percent: number) => {
	if (percent < 1.5) {
		return 'success';
	} else if (percent < 3) {
		return 'primary';
	} else if (percent < 5) {
		return 'warning';
	} else {
		return 'red'
	}
}
const detail = (event: any, body: any) => {
	const jewelryIds: number[] = body.item.jewelryIds;
	if (jewelryIds && jewelryIds.length > 0) {
		navigateTo({
			name: 'report-jewelry',
			query: {
				jewelryIds: jewelryIds
			}
		})
	}
}
const chartSummary = () => {
	dialog.value = true
}
onMounted(() => {
	useStaff().list();
	useEntryCategory().list();
	// fetchData();
})
</script >

<template >
	<ClientOnly >
		<Teleport to="#report-filter-tel">
			<v-btn-toggle
				color="deep-purple-accent-3"
				rounded="3"
				divided
				group
				border
			>
				<v-btn
					v-for="to in tableOptions"
					value="month"
				>
					{{ to.label }}
				</v-btn >
			</v-btn-toggle >
		</Teleport >
	</ClientOnly >
	<div class="d-flex">
		<ReportChartRefresh
			:width="900"
		>
			<LogicChartEntryRadar
				#="{data, options}"
				:filter="filter"
			>
				<Radar
					:options="options"
					:data="data"
				/>
			</LogicChartEntryRadar >
		</ReportChartRefresh >
		<v-data-table-server
			hover
			:height="$vuetify.display.height - 270"
			:headers="headers"
			:items="<EntryWithWeight[]>data?.records"
			:items-length="data?.pagination?.totalRecord | 0"
			:loading="loading"
			:items-per-page-text="$t('itemsPerPageText')"
			sticky
			@click:row="detail"
		>
			<template #footer.prepend>
				<div class="mx-4 d-flex align-center cursor-pointer">
					<v-btn
						variant="tonal"
						:text="$t('summary')"
						append-icon="mdi-chart-pie"
						class="mr-2"
						:loading="loading"
						:disabled="loading"
						@click="chartSummary"
					/>
					{{ $t('total') + $t('weight') }}៖
					<span >{{
							$t('weightInit')
						   }}: </span ><b class="text-indigo-darken-4">{{
						formatWeight(data?.summary['totalWeightInit'])
																	   }}
																	   &nbsp;</b >
					<span > | <v-icon
						color="indigo"
						icon="$sortAsc"
					/>{{ $t('add') }}: </span > <b >{{ formatWeight(data?.summary['totalWeightAdded']) }}
													&nbsp; </b >
					<span > | <v-icon
						color="indigo"
						icon="$sortDesc"
					/>{{ $t('remnant') }}: </span >
					<b >{{ formatWeight(data?.summary['totalWeightRemaining']) }} &nbsp; </b >
					<span > | <v-icon
						color="error"
						icon="mdi-alert-box-outline"
					/>{{ $t('loss') }}: </span >
					<b
						class="text-error"
					>{{ formatWeight(data?.summary['totalWeightLoss']) }} </b >
					<!--				<v-chip-->
					<!--					size="small"-->
					<!--					class="font-weight-bold"-->
					<!--					:color="colorWarn(total('weightLoss') / (total('weightInit') + total('add')) * 100)"-->
					<!--				>-->
					<!--					{{ (total('weightLoss') / (total('weightInit') + total('add')) * 100).toFixed(2) }} %-->
					<!--				</v-chip >-->
				</div >
			</template >
			<template #loading>
				<v-skeleton-loader
					type="list-item@2"
				></v-skeleton-loader >
			</template >
			<template #no-data>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</template >
			<!--			<template #item.photoUrls="{value}">-->
			<!--				<UtilPhotos :src="value"/>-->
			<!--			</template >-->
			<template #item.categoryId="{value, item}">
				<LogicEntryCategory
					:id="value"
					#="{title, icon, color}"
				>
					<v-chip
						size="small"
						class="font-weight-bold"
						variant="elevated"
						label
						:text="title"
						:append-icon="icon"
						:color="color"
					/>
				</LogicEntryCategory >
				<v-sheet
					width="150"
					class="d-flex flex-wrap"
				>
					<UtilMaterialView
						v-for="mt in item.materials"
						:code="mt.materialCode"
						:level="mt.netLevel"
					/>
				</v-sheet >
			</template >
			<!--			<template #item.entryNumber="{value, item}">-->
			<!--				<div class="d-flex flex-column pa-1">-->
			<!--					<div class="font-weight-bold">{{ value }}</div >-->
			<!--					<div v-if="item.materialCode">-->
			<!--						{{ item.materialCode }}-->
			<!--						- -->
			<!--						{{ item.netLevel }}%-->
			<!--					</div >-->
			<!--				</div >-->
			<!--			</template >-->
			<template #item.createdAt="{value}">
				<UtilDateView
					class="text-caption"
					:date="value"
					:show-day="true"
					format="DD/MM/YYYY hh:mm a"
				/>
			</template >
			<template #item.updatedAt="{value}">
				<UtilDateView
					v-if="value"
					class="text-caption"
					:date="value"
					:show-day="true"
					format="DD/MM/YYYY hh:mm a"
				/>
			</template >
			<template #item.weightInit="{value}">
					<span class="font-weight-bold text-indigo-darken-4">
						{{ value }}
					</span >
			</template >
			<template #item.weightUpdate="{item, value}">
				<div class="d-flex flex-column align-end ga-1 py-1">
					<div class="font-weight-bold text-success">{{ item.weightUpdate }}</div >
					<div
						v-if="value"
						class="d-flex flex-row"
					>{{ $t('loss') }}:
						<v-sheet
							min-width="35"
							class="text-error text-right"
						>{{ item.weightLoss }}
						</v-sheet >
					</div >
					<div
						v-if="value"
						class="d-flex flex-row"
					>{{ $t('percent') }}:
						<v-sheet
							min-width="35"
							:class="[`text-${colorWarn(value / (item.weightJeweller + item.add )  * 100)}`, 'font-weight-bold text-right text-caption']"
						>
							{{ useUtil().percentage(item.weightLossNet) }}
						</v-sheet >
					</div >
				</div >
			</template >
		</v-data-table-server >
	</div >
	<div >
		<v-dialog
			v-model="dialog"
			no-click-animation
			width="auto"
		>
			<ReportEntrySummary
				:summary="summary"
			/>
		</v-dialog >
	</div >
</template >

<style scoped>

</style >