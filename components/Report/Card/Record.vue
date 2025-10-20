<script
	setup
	lang="ts"
>
import {Bar} from "vue-chartjs";
import {useDate} from "vuetify";
import {ReportDialogFinishedJW} from "#components";

interface ListData {
	finishedAt: Date;
	customerId: number;
	categoryId: number;
	jewelryId: number;
	groupName: string;
	code: string;
	weight: number;
	materialCode: string;
	netLevel: number;
	weightNet: number;
	dayIndex: number;
}

interface SummaryItem {
	day: number;
	index: number;
	count: number;
	weight: number;
	weightNet: number;
}


const prop = withDefaults(defineProps<{
	variant: 'all' | string;
	startDate: string;
	endDate: string;
}>(), {
	variant: 'all'
})


const dialog = ref(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});

const {getDate} = useDate();
const daysInMonth = computed(() => {
	return Array.from({length: 31}, (_, i) => i + 1);
})

const groups = ref<any[]>([]);
const filter = ref({
	groupName: null,
	materialCode: null,
	isNet: false,
})
const listDataArray: ListData[] = Array.from({length: 2000}, (_, i) => {
	const day = Math.floor(Math.random() * 15) + 1;
	const finishedAt = new Date(`2025-10-${String(day).padStart(2, '0')}`)
	const netLevel = Math.floor(Math.random() * 100) + 1;// netLevel between 1 and 100
	const weight = parseFloat((Math.random() * (3000 - 50) + 50).toFixed(2));
	const weightNet = calculateNetWeight(weight, netLevel);
	return {
		index: i + 1,
		finishedAt,
		customerId: 10 + i,
		categoryId: (i % 3) + 1,
		jewelryId: 5000 + i + 1,
		code: `JWL-${String(i + 1).padStart(3, '0')}`,
		weight, // weight between 5 and 15
		materialCode: ['K', 'KW', 'S'][i % 3],
		groupName: ['Somnang', 'CEO', 'HEATY'][i % 3],
		netLevel,
		weightNet,
		dayIndex: getDate(finishedAt),
	}
});

const responseData = ref(null);


const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	responseData.value = await useReport().manufacturingDailyTrackingCount({
		startDate: defaultDateFormat(prop.startDate),
		endDate: defaultDateFormat(prop.endDate),
	});
	loading.value = false;
}

function getDaySummaries(data: typeof listDataArray): SummaryItem[] {
	const days = [...new Set(data.map(item => item.dayIndex))].sort((a, b) => a - b);
	return days.map((day, i) => {
		let filtered = data.filter(item => item.dayIndex === day);


		return {
			day,
			index: i + 1,
			count: filtered.length,
			weight: sumKeys(filtered, ['weight']),
			weightNet: sumKeys(filtered, ['weightNet']),
		};
	});
}

const newArrayData = computed<SummaryItem[]>(() => {
	if (listDataArray.length === 0) return [];
	groups.value = [...new Set(listDataArray.map(l => l.groupName))];
	let filtered = listDataArray ?? []
	if (filter.value.materialCode) {
		filtered = filtered.filter(item => item.materialCode === filter.value.materialCode);
	}
	return getDaySummaries(filtered);
});

const chartConfig = computed(() => {

	const config: any = {
		type: 'bar',
		data: {
			labels: daysInMonth.value,
			datasets: [
				{
					label: $t('quantity'),
					data: newArrayData.value.map(n => n.count),
					borderColor: '#263238',
					order: 1,
					yAxisID: 'y'
				},
				{
					label: $t('weight'),
					data: newArrayData.value.map(n => n[filter.value.isNet ? 'weightNet' : 'weight']),
					borderColor: filter.value.isNet ? '#FF6D00' : 'green',
					type: 'line',
					order: 0,
					yAxisID: 'y1'
				},
			]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: false,
				mode: 'index',
			},
			plugins: {
				datalabels: {
					display: true,
					backgroundColor: function (context: any) {
						return context.dataset.borderColor;
					},
					color: 'white',
					font: useChart().label,
					formatter: Math.round,
					padding: 4
				},
				legend: {
					display: true,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					display: false,
					bodyFont: useChart().scaleFont,
				}

			},

			elements: {
				line: {
					fill: false,
					tension: 0.4
				}
			},

			scales: {
				x: {
					display: true,
					title: {
						display: true,
						color: '#5D4037',
						font: useChart().labelFont
					},
				},
				y: {
					display: false,
					title: {
						display: true,
						color: '#004D40',
						text: $t('weight') + $t('jw'),
						font: useChart().labelFont
					},
					min: 0
				},
				y1: {
					display: true,
					title: {
						display: true,
						color: '#004D40',
						text: $t('weight') + $t('jw'),
						font: useChart().labelFont
					},
					ticks: {
						callback: value => formatNum(value, 'compact')
					},
					min: 0
				}
			},

			onClick: (event, elements, chart) => {
				let filteredArray = [];
				if (elements.length > 0) {
					const {index, datasetIndex} = elements[0];
					const label = chart.data.labels[index];
					const value = chart.data.datasets[datasetIndex].data[index];

					filteredArray = Array.from(listDataArray).filter(item => item.dayIndex === label);
					component.value = ReportDialogFinishedJW;
					bind.value = {
						prop: {
							items: filteredArray
						},
						event: {
							close: () => {
								filteredArray = []
								dialog.value = false
							}
						}

					}
					dialog.value = true
					// You can trigger custom logic here, like:
					// navigateTo(`/details/${index}`);
				}
			}
		},
	};
	return config
})
watch(() => prop.startDate, () => {
	fetchData();
}, {
	deep: true,
	immediate: true,
})
</script>

<template>
	<v-card
		class="w-100"
		elevation="2"
		min-height="200"
	>
		<UtilLoading v-if="loading"/>
		<div v-else>
			<div class="d-flex flex-row ga-2 pa-2">
				<div>
					<v-select
						clearable
						:label="$t('group')"
						:items="groups"
						hide-details
						min-width="180"
						v-model="filter.groupName"
					/>
				</div>
				<div>
					<v-select
						clearable
						:label="$t('material')"
						:items="['K', 'KW', 'S']"
						hide-details
						min-width="180"
						v-model="filter.materialCode"
					/>
				</div>
				<div>
					<v-switch
						density="compact"
						color="accent"
						hide-details
						label="សុទ្ធ(24K)"
						v-model="filter.isNet"
					/>
				</div>

			</div>
			<ReportDashboardElement :height="360">
				<Bar
					:data="chartConfig.data"
					:options="chartConfig.options"
				></Bar>
			</ReportDashboardElement>
		</div>
	</v-card>
	<v-dialog
		v-model="dialog"
		persistent
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>