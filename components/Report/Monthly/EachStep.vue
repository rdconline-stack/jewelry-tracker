<script
	setup
	lang="ts"
>
import {Line} from "vue-chartjs";
import {useDateFormat} from "@vueuse/core";

const props = defineProps<{
	startDate: string | Date,
	endDate: string | Date,
	step: any,
	prevItem: any[],
	currentItem: any[],
}>();

const countTotalPrev = computed(() => props.prevItem.map((item: any) => item.jewelryCount).reduce((a, b) => a + b, 0));
const countTotalCurrent = computed(() => props.currentItem.map((item: any) => item.jewelryCount).reduce((a, b) => a + b, 0));

const percentEstimate = computed(() => ((countTotalCurrent.value - countTotalPrev.value) / countTotalPrev.value) * 100);
const chartConfig = computed(() => {
	let datasets: any[] = [];
	
	const monthday = [];
	for (let i = 1; i <= 31; ++i) {
		monthday.push(i.toString());
	}
	
	if (props.prevItem && props.prevItem.length > 0) {
		datasets = [
			{
				data: props.prevItem.map((item: any) => item.jewelryCount),
				backgroundColor: 'orange',
				borderWidth: 2.8,
				pointStyle: true,
				pointRadius: 10,
				pointHoverRadius: 8,
				fill: false,
				showLine: true,
				cubicInterpolationMode: 'monotone',
				tension: 0.8,
				datalabels: {
					align: 'center',
					anchor: 'center'
				}
			},
			{
				data: props.currentItem.map((item: any) => item.jewelryCount),
				backgroundColor: '#1B5E20',
				borderWidth: 2.8,
				pointStyle: true,
				pointRadius: 15,
				pointHoverRadius: 8,
				fill: false,
				showLine: true,
				cubicInterpolationMode: 'monotone',
				tension: 0.8,
				datalabels: {
					align: 'center',
					anchor: 'center'
				}
			}
		]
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
					display: true,
					backgroundColor: function (context: any) {
						return context.dataset.borderColor;
					},
					color: 'white',
					font: useChart().label,
					formatter: Math.round,
					padding: 6
				},
				legend: {
					display: false,
					labels: {
						font: useChart().labelFont
					}
				},
				tooltip: {
					display: true,
					bodyFont: useChart().scaleFont,
				}
			},
			
			elements: {
				line: {
					fill: true,
					tension: 0.4
				}
			},
			scales: {
				x: {
					display: true,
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
					suggestedMax: 20,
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
	<ReportDashboardElement :height="380">
		<template #top>
			<v-card-title
				class="d-flex flex-row ga-2 align-center text-body-2 py-2"
			>
				<v-chip
					variant="text"
					class="font-weight-bold"
					:text="$t(step.value)"
					:color="useChart().color(step.index)"
					:append-icon="step.icon"
				/>
				<v-spacer></v-spacer>
				<div class="d-flex flex-row ga-2">
					<pre>{{ $t(useDateFormat(startDate, 'MMMM').value.toLowerCase()) }}:</pre>
					<b>{{ formatNum(countTotalPrev) }}</b>
				</div>
				,
				<div class="d-flex flex-row ga-2">
					<pre>{{ $t(useDateFormat(endDate, 'MMMM').value.toLowerCase()) }}:</pre>
					<b>{{ formatNum(countTotalCurrent) }}</b>
				</div>
				<v-chip
					class="d-flex flex-row align-center font-weight-bold"
					:color="percentEstimate > 0 ?'success': 'error'"
				>{{ percentEstimate > 0 ? '+' : '' }}{{
						formatNum(percentEstimate, 'standard', 2)
					}}%
				</v-chip>
				<v-spacer></v-spacer>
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
</template>

<style scoped>

</style>