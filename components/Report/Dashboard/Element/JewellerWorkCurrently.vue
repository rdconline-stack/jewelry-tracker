<script
	setup
	lang="ts"
>
import {Bar} from "vue-chartjs";

const prop = defineProps<{
	items: any[]
}>();

const staffMap = useState<any>('staffMap');

let jewellers = [];
const entryCategories = computed(() => [...new Set(prop.items.map(item => item.entryCategoryId))].filter(e => e));
const grades = computed(() => [...new Set(prop.items.map(item => item.grade))].filter(e => e));
const entryCategoryMap = useState<any>('entryCategoryMap');


const filter = ref({
	entryCategory: null,
	grade: null,
})

// const unsettledJewellers = computed<any[]>(() => prop.items.filter(item => item.jewellerIds.length == 0));
const config = computed(() => {
	let itemsFiltered = prop.items;
	let setJewellers = [];
	let counts: any[] = [];
	if (filter.value.entryCategory) {
		itemsFiltered = itemsFiltered.filter(item => item.entryCategoryId == filter.value.entryCategory);
	}
	if (filter.value.grade) {
		itemsFiltered = itemsFiltered.filter(item => item.grade == filter.value.grade);
	}
	
	
	itemsFiltered.forEach(item => {
		jewellers.push(...(item.jewellerIds || []));
	})
	setJewellers = [...new Set(jewellers)].filter(j => j);
	
	const unsettledJewellers = itemsFiltered.filter(item => item.jewellerIds.length == 0);
	
	setJewellers.forEach(jw => {
		counts.push(
			itemsFiltered.filter(item => item.jewellerIds.includes(jw)).length
		)
	});
	counts = counts.concat(unsettledJewellers.length);
	return {
		type: 'line',
		data: {
			labels: setJewellers.map(jw => staffMap.value[jw]?.fullName || 'Unknown').concat($t('unsettle')),
			datasets: [
				{
					data: counts,
					backgroundColor: (context) => {
						return context.dataIndex === setJewellers.length ? useChart().CHART_COLORS.red : useChart().CHART_COLORS.primary;
					},
					pointStyle: false,
					borderWidth: 1,
					borderRadius: 10,
					borderSkipped: false,
				},
			]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: true,
				mode: 'index',
			},
			plugins: {
				datalabels: {
					display: true,
					font: useChart().scaleFont,
					color: 'white',
					padding: 4
				},
				legend: {
					display: false,
					labels: {
						usePointStyle: true,
						font: {...useChart().titleFont, weight: 'bold'},
						color: 'black'
					}
				},
				
				tooltip: {
					mode: 'nearest',
					intersect: true,
					usePointStyle: true,
					footerMarginTop: 10,
					titleFont: useChart().scaleFont,
					bodyFont: useChart().scaleFont,
					footerFont: useChart().scaleFont,
					bodyAlign: 'left',
					displayColors: true,
					callbacks: {
						label: (item) => $t('quantity') + $t('jw') + ':' + item.raw,
					}
				}
				
			},
			scales: {
				x: {
					display: true,
					title: {
						display: false,
						color: '#004D40',
						text: $t('quantity') + $t('jw'),
						font: useChart().labelFont
					},
					ticks: {
						color: 'black',
						font: {...useChart().scaleFont, weight: 'bold'},
					},
					grid: {
						display: true,
						drawOnChartArea: false // only want the grid lines for one axis to show up
					},
				},
				y: {
					display: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('jw'),
						font: useChart().labelFont
					},
					ticks: {
						color: 'black',
						font: {...useChart().scaleFont, weight: 'bold'},
					},
					
					min: 0,
					suggestedMin: 0,
					suggestedMax: 10,
					grid: {
						drawOnChartArea: true
					}
				},
			},
		},
	}
})
</script>

<template>
	<ReportDashboardElement>
		<template #top>
			<v-card-title class="d-flex flex-row align-center text-body-2 font-weight-bold ga-2">
				<v-icon icon="mdi-account-tag"/>
				
				<span>{{ $t('set') + $t('jeweller') }}</span>
			</v-card-title>
			<v-divider/>
		</template>
		<template #default>
			<Bar
				v-if="config.options && config.data"
				:data="config.data"
				:options="config.options"
			></Bar>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="d-flex flex-row justify-space-between">
				<v-btn-toggle
					color="indigo"
					variant="flat"
					density="comfortable"
					class="border-e"
					v-if="entryCategoryMap"
					divided
					v-model="filter.entryCategory"
				>
					<v-btn
						v-for="category in entryCategories"
						:append-icon="entryCategoryMap[category].icon"
						:value="category"
					>
						{{ entryCategoryMap[category]?.title }}
					</v-btn>
				</v-btn-toggle>
				<v-spacer/>
				<v-btn-toggle
					color="indigo"
					variant="flat"
					density="comfortable"
					class="border-s"
					divided
					v-model="filter.grade"
				>
					<v-btn
						v-for="grade in grades"
						:value="grade"
						:text="grade"
					>
					</v-btn>
				</v-btn-toggle>
			</div>
		</template>
	
	</ReportDashboardElement>
	<!--	<div>-->
	<!--		{{ setJewellers }}-->
	<!--		{{ items }}-->
	<!--	</div>-->
</template>

<style scoped>

</style>