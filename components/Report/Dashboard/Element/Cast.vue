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
	refresh
} = await useLazyAsyncData('dashboard-daily-count', () => useReport().manufacturingDailyTrackingCount({
	startDate: useDateFormat(startDate.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(endDate.value, 'YYYY-MM-DD').value,
}));

const showLabel = ref(false);

const chartConfig = computed(() => {
	const datasets = [
		{
			label: $t('use'),
			data: [
				8007,
				3457,
				2678,
				4870,
				3654,
				5003
			],
			backgroundColor: useChart().CHART_COLORS.primary,
			borderColor: useChart().CHART_COLORS.primary,
			borderWidth: 1.8,
			pointStyle: false,
			pointRadius: 5,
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
			label: $t('root'),
			data: [
				1000,
				1250,
				1009,
				550,
				3000,
				2580
			],
			backgroundColor: useChart().CHART_COLORS.purple,
			borderColor: useChart().CHART_COLORS.purple,
			borderWidth: 1.8,
			pointStyle: false,
			pointRadius: 5,
			pointHoverRadius: 8,
			fill: false,
			showLine: true,
			cubicInterpolationMode: 'monotone',
			tension: 1,
			datalabels: {
				align: 'center',
				anchor: 'center'
			}
		},
		{
			label: $t('jw'),
			data: [
				1500,
				2540,
				1009,
				550,
				2540,
				1578
			],
			backgroundColor: useChart().CHART_COLORS.green,
			borderColor: useChart().CHART_COLORS.green,
			borderWidth: 1.8,
			pointStyle: false,
			pointRadius: 5,
			pointHoverRadius: 8,
			fill: false,
			showLine: true,
			cubicInterpolationMode: 'monotone',
			tension: 1,
			datalabels: {
				align: 'center',
				anchor: 'center'
			}
		},
		{
			type: 'bar',
			label: $t('loss'),
			data: [
				47,
				74,
				15,
				45,
				14,
				14
			],
			backgroundColor: useChart().transparentize(useChart().CHART_COLORS.red, 0.8),
			borderColor: useChart().CHART_COLORS.red,
			pointStyle: false,
			pointRadius: 5,
			pointHoverRadius: 8,
			fill: false,
			showLine: true,
			cubicInterpolationMode: 'monotone',
			tension: 1,
			datalabels: {
				align: 'center',
				anchor: 'center'
			},
			yAxisID: 'y2'
		}
	];
	
	const monthday: any[] = [];
	const labels = [];
	for (let i = 1; i <= getDate(endOfMonth(new Date())); ++i) {
		monthday.push(i.toString());
	}
	
	for (let i = 1; i <= getDate(new Date()); ++i) {
		labels.push(i.toString());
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
					backgroundColor: function (context) {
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
					enabled: false,
					display: false,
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
					beginAtZero: true,
					title: {
						display: true,
						color: '#5D4037',
						text: $t('daysOf') + $t(date.format(endDate.value, 'month').toLowerCase()),
						font: useChart().labelFont
					},
					min: -1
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
					min: 0,
					ticks: {
						callback: function (value) {
							return formatNumber(value, "compact", 0);
						},
						type: 'linear',
						color: 'black',
					},
				},
				y2: {
					type: 'linear', // only linear but allow scale type registration. This allows extensions to exist solely for log scale for instance
					position: 'right',
					reverse: false,
					title: {
						display: true,
						color: 'black',
						text: $t('weight') + $t('jw'),
						font: useChart().scaleFont
					},
					maxRotation: 25,
					ticks: {
						callback: function (value) {
							return formatNumber(value, "compact", 0);
						},
						type: 'linear',
						color: 'black',
						z: 1,
						showLabelBackdrop: true
					},
					grid: {
						drawOnChartArea: false // only want the grid lines for one axis to show up
					}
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
	<ReportDashboardElement :height="380">
		<template #top>
			<v-card-title class="d-flex flex-row ga-2 align-center text-body-2 py-0">
				<v-icon icon="mdi-fireplace"/>
				<b>{{ $t('cast') }}</b>
				<v-spacer></v-spacer>
				<v-checkbox
					color="indigo"
					class="ma-0 pa-0 text-body-2 font-italic"
					density="comfortable"
					:label="$t('showLabel')"
					hide-details
					v-model="showLabel"
				/>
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