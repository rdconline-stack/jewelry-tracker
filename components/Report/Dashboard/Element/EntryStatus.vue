<script
	setup
	lang="ts"
>
import {Bar, Line} from "vue-chartjs";


const {
	data: items,
	status,
	refresh
} = await useLazyAsyncData('dashboard-entry-unfinished', () => useReport().entryUnfinished());

const colorDays = (countedDay: number) => {
	if (countedDay > 9) {
		return '#E53935'
	}
	if (countedDay > 7) {
		return '#E57373'
	}
	if (countedDay > 5) {
		return '#FFB74D'
	}
	if (countedDay > 4) {
		return '#FFCC80'
	}
	if (countedDay > 3) {
		return '#FFE0B2'
	}
	if (countedDay > 2) {
		return '#D4E157'
	}
	if (countedDay > 1) {
		return '#A5D6A7'
	}
	if (countedDay > 0) {
		return '#43A047'
	}
	return '#BDBDBD'
};

const entryCategories = useState<any[]>('entryCategories');
const filter = ref({
	categoryId: null,
	status: null,
})
const counted = ref(0)
const chartConfig = computed(() => {
	
	const datasets = [
		// {
		// 	label: $t('jeweller'),
		// 	data: [5, 12, 34, 15, 16, 85, 23, 3, 0],
		// 	borderColor: useChart().color(1),
		// 	borderWidth: 2,
		// 	pointStyle: 'circle',
		// 	pointRadius: 5,
		// 	pointHoverRadius: 8,
		// 	showLine: true,
		// },
		// {
		// 	label: $t('closable'),
		// 	data: [1, 4, 12, 1, 3, 5, 5, 7, 0],
		// 	borderColor: useChart().color(5),
		// 	borderWidth: 1.3,
		// 	pointStyle: 'rectRot',
		// 	borderDash: [2, 3],
		// 	pointRadius: 5,
		// 	pointHoverRadius: 8,
		//
		// 	showLine: true,
		// }
	];
	
	
	if (status.value === 'success') {
		if (items.value.records && items.value.records.length > 0) {
			const statues = [...new Set(items.value.records.map(item => item.status))];
			statues.forEach((st, stIndex) => {
				datasets.push(
					{
						label: $t(st.toLowerCase()),
						data: entryCategories.value.map(e => {
							return items.value.records
								.filter(item => (item.categoryId == e.id) && (item.status == st))
								.length
						}),
						borderColor: stIndex > 0 ? 'orange' : '#9575CD',
						borderWidth: 1.5,
						pointStyle: stIndex > 0 ? 'circle' : 'rectRot',
						borderDash: stIndex > 0 ? [2, 3] : [0, 0],
						pointRadius: 5,
						pointHoverRadius: 8,
						showLine: true,
					}
				)
			})
		}
	}
	
	const config: any = {
		type: 'line',
		data: {
			labels: entryCategories.value.map(c => c.title),
			datasets
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: false,
				mode: 'index',
			},
			plugins: {
				legend: {
					display: true,
					labels: {
						usePointStyle: true,
						font: useChart().labelFont
					}
				},
				tooltip: {
					display: true
				}
				
			},
			scales: {
				x: {
					ticks: {
						color: 'black'
					},
					display: true,
					title: {
						display: true,
						color: '#5D4037',
						text: $t('entryCategory'),
						font: useChart().labelFont
					},
				},
				y: {
					display: true,
					ticks: {
						color: 'indigo'
					},
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('entry'),
						font: useChart().labelFont
					},
					suggestedMin: 0,
					suggestedMax: 25,
					min: 0
				}
			},
			
			onClick: (e) => {
				useUtil().testJson(e);
				// const jewelry = sortItems.find(jw => jw.jewelryCode === e.chart.tooltip.title[0]);
				// emit('pointClick', jewelry);
			}
		},
	};
	return config;
});
const barChartConfig = computed(() => {
	let sortItems = items.value.records.sort((a: any, b: any) => new Date(a.progressUpdatedAt).getTime() - new Date(b.progressUpdatedAt).getTime());
	if (filter.value.categoryId) {
		sortItems = sortItems.filter(item => item.categoryId == filter.value.categoryId);
	}
	if (filter.value.status) {
		sortItems = sortItems.filter(item => item.status == filter.value.status);
	}
	counted.value = sortItems.length
	const datasets = [
		{
			pointRadius: 5,
			pointHoverRadius: 10,
			data: sortItems
				.map((jw) => {
					const days = useUtil().calculateDuration(new Date(jw.progressUpdatedAt), new Date()).days;
					return days === 0 ? 1 : days;
				}),
			backgroundColor: sortItems
				.map((jw) => {
					const days = useUtil().calculateDuration(new Date(jw.progressUpdatedAt), new Date()).days;
					return colorDays(days)
				}),
		},
	];
	
	
	const config: any = {
		type: 'bar',
		data: {
			labels: items.value.records.map(item => item.entryNumber),
			datasets
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			interaction: {
				intersect: false,
				mode: 'index',
			},
			plugins: {
				legend: {
					display: false,
					labels: {
						usePointStyle: true,
						font: useChart().labelFont
					}
				},
				tooltip: {
					display: true
				}
				
			},
			scales: {
				x: {
					ticks: {
						display: false
					},
					display: true,
					title: {
						display: false,
						color: '#5D4037',
						text: $t('entry'),
						font: useChart().labelFont
					},
				},
				y: {
					display: true,
					ticks: {
						color: 'indigo',
						font: useChart().scaleFont,
					},
					title: {
						display: true,
						color: '#004D40',
						text: $t('quantity') + $t('day') + $t('inactive'),
						font: useChart().labelFont
					},
					suggestedMin: 0,
					suggestedMax: 10,
				}
			},
			
			onClick: (e) => {
				useUtil().testJson(e);
				// const jewelry = sortItems.find(jw => jw.jewelryCode === e.chart.tooltip.title[0]);
				// emit('pointClick', jewelry);
			}
		},
	};
	return config;
});


</script>

<template>
	<div
		v-if="status === 'pending'"
		class="pt-3 text-center"
	>
		Loading data!!
	</div>
	<v-row
		dense
		no-gutters
		v-if="status==='success'"
	>
		<v-col
			cols="4"
			class="pr-1"
		>
			<ReportDashboardElement :height="429">
				<template #top>
					<v-card-title class="d-flex flex-row ga-2 align-center text-body-2 bg-red-lighten-1">
						<v-icon icon="mdi-clipboard-list-outline"/>
						<b>{{ $t('entryStatus') }}</b>
					</v-card-title>
					<v-divider></v-divider>
				</template>
				<template #default>
					<Line
						v-if=" chartConfig.options && chartConfig.data"
						:data="chartConfig.data"
						:options="chartConfig.options"
					></Line>
				</template>
			</ReportDashboardElement>
		</v-col>
		<v-col cols="8">
			<ReportDashboardElement :height="380">
				<template #top>
					<v-card-title class="d-flex flex-row ga-2 align-center text-body-2 bg-indigo-lighten-5 pa-1">
						<v-icon icon="mdi-lightning-bolt"/>
						<b>{{ $t('entryFollowUp') }}</b>
						<div>{{ counted }}</div>
						<v-spacer/>
						<v-btn-toggle
							mandatory
							border
							divided
							density="compact"
							color="indigo"
							variant="elevated"
							v-model="filter.status"
						>
							<v-btn size="small">
								{{ $t('all') }}
							</v-btn>
							<v-btn
								variant="text"
								size="small"
								value="in_progress"
							>
								{{ $t('in_progress') }}
							</v-btn>
							<v-btn
								variant="text"
								size="small"
								value="closable"
							>
								{{ $t('closable') }}
							</v-btn>
						</v-btn-toggle>
					</v-card-title>
					<v-divider></v-divider>
				
				</template>
				<template #default>
					<Bar
						v-if=" barChartConfig.options && barChartConfig.data"
						:data="barChartConfig.data"
						:options="barChartConfig.options"
					></Bar>
				</template>
				<template #bottom>
					<div class="text-center my-1 px-1 d-flex flex-row align-center justify-center">
						<v-btn-toggle
							mandatory
							border
							divided
							density="compact"
							color="indigo"
							variant="elevated"
							v-model="filter.categoryId"
						>
							<v-btn :value="null">{{ $t('all') }}</v-btn>
							<v-btn
								v-for="cat in entryCategories"
								variant="text"
								size="small"
								:append-icon="cat.icon"
								:value="cat.id"
							>{{ cat.title }}
							</v-btn>
						</v-btn-toggle>
					
					</div>
				</template>
			</ReportDashboardElement>
		</v-col>
	</v-row>
</template>

<style scoped>

</style>