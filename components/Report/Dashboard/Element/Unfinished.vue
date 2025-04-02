<script
	setup
	lang="ts"
>
import {Line} from "vue-chartjs";
import {useDateFormat} from "@vueuse/core";
import {useDate} from "vuetify";


const {getDate, startOfMonth, endOfMonth} = useDate();
const date = useDate();
const startDate = ref(startOfMonth(new Date()));
const endDate = ref(new Date());
const {
	data: items,
	status,
} = await useLazyAsyncData('dashboard-daily-count', () => useReport().manufacturingDailyTrackingCount({
	startDate: useDateFormat(startDate.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(endDate.value, 'YYYY-MM-DD').value,
}))

const chartConfig = computed(() => {
	const datasets: any = [];
	
	const monthday = [];
	const labels: any = [];
	for (let i = 1; i <= getDate(endOfMonth(new Date())); ++i) {
		monthday.push(i.toString());
	}
	for (let i = 1; i <= getDate(new Date()); ++i) {
		labels.push(i.toString());
	}
	
	if (status.value === 'success') {
		if (items.value && items.value.length > 0) {
			const steps: any[] = [...new Set(items.value.map((item: any) => item.step))];
			steps.forEach((step, stepIndex) => {
				datasets.push(
					{
						label: $t(step.toLowerCase()),
						data: labels.map((l: any) => {
							return items.value
								.filter((item: any) => (getDate(new Date(item.startedDate)) == l) && (item.step == step))
								.reduce((acc, next) => acc + next.jewelryCount, 0);
						}),
						borderColor: useChart().color(stepIndex),
						borderWidth: 1.4,
						pointerStyle: 'dash',
						pointRadius: 5,
						pointHoverRadius: 8,
						fill: false,
						showLine: true,
						cubicInterpolationMode: 'monotone',
						tension: 0.5
					}
				)
			});
		}
		
	}
	
	const config: any = {
		type: 'line',
		data: {
			labels: monthday,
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
				datalabels: {
					display: false,
					
				},
				legend: {
					display: true,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					display: true,
					tooltip: {
						display: true,
						titleFont: useChart().scaleFont,
						bodyFont: useChart().scaleFont,
					}
				}
			},
			scales: {
				x: {
					display: true,
					title: {
						display: true,
						color: '#5D4037',
						text: $t('daysOf') + $t(date.format(endDate.value, 'month').toLowerCase()),
						font: useChart().labelFont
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
					suggestedMin: 0,
					suggestedMax: 50,
					min: 0
				}
			},
			
			onClick: (e: any) => {
				// const jewelry = sortItems.find(jw => jw.jewelryCode === e.chart.tooltip.title[0]);
				// emit('pointClick', jewelry);
			}
		},
	};
	return config;
});


</script>

<template>
	<ReportDashboardElement>
		
		<template #top>
			<v-card-title class="d-flex flex-row ga-2 align-center text-body-2">
				<v-icon icon="mdi-file-tree"/>
				<b>{{ $t('healthWork') }}</b>
			</v-card-title>
			<v-divider></v-divider>
		</template>
		<template #default>
			<div
				v-if="status === 'pending'"
				class="pt-3 text-center"
			>
				Loading data!!
			</div>
			<Line
				v-if="status === 'success' && chartConfig.options && chartConfig.data"
				:data="chartConfig.data"
				:options="chartConfig.options"
			></Line>
		</template>
	</ReportDashboardElement>
</template>

<style scoped>

</style>